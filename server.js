
require("dotenv").config();

const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");


const app = express();

const PORT = Number(process.env.PORT) || 5000;
const SESSION_SECRET = process.env.SESSION_SECRET;

const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const DATABASE_FILE = path.join(DATA_DIR, "db.json");

if (!SESSION_SECRET || SESSION_SECRET.length < 32) {
    console.error(
        "ERROR: Add a SESSION_SECRET of at least 32 characters to your .env file."
    );
    process.exit(1);
}

if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(DATABASE_FILE)) {
    fs.writeFileSync(
        DATABASE_FILE,
        JSON.stringify(
            {
                users: [],
                activity: [],
                version: 1
            },
            null,
            2
        )
    );
}

// --------------------------------------------------
// DATABASE HELPERS
// --------------------------------------------------

function readDatabase() {
    try {
        const rawData = fs.readFileSync(DATABASE_FILE, "utf8");
        const database = JSON.parse(rawData);

        if (!Array.isArray(database.users)) {
            database.users = [];
        }

        if (!Array.isArray(database.activity)) {
            database.activity = [];
        }

        return database;
    } catch (error) {
        console.error("Database reading error:", error.message);
        throw new Error("Unable to read the application database.");
    }
}

function writeDatabase(database) {
    const temporaryFile = DATABASE_FILE + ".tmp";

    try {
        fs.writeFileSync(
            temporaryFile,
            JSON.stringify(database, null, 2),
            "utf8"
        );

        fs.renameSync(temporaryFile, DATABASE_FILE);
    } catch (error) {
        if (fs.existsSync(temporaryFile)) {
            fs.unlinkSync(temporaryFile);
        }

        console.error("Database writing error:", error.message);
        throw new Error("Unable to save application data.");
    }
}

function addActivity(database, userId, message) {
    database.activity.unshift({
        id: crypto.randomUUID(),
        userId,
        message,
        createdAt: new Date().toISOString()
    });

    // Keep the latest 500 activity entries.
    database.activity = database.activity.slice(0, 500);
}

// --------------------------------------------------
// SECURITY AND MIDDLEWARE
// --------------------------------------------------

app.disable("x-powered-by");

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", "data:"],
                connectSrc: ["'self'"],
                fontSrc: ["'self'", "data:"],
                objectSrc: ["'none'"],
                frameAncestors: ["'none'"],
                baseUri: ["'self'"],
                formAction: ["'self'"],
                upgradeInsecureRequests: null
            }
        }
    })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(
    session({
        name: "digisaathi.sid",
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 4
        }
    })
);

// Login and registration rate limiter.
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many attempts. Please try again after 15 minutes."
    }
});


// General API rate limiter.
// Render health checks are excluded so they are not blocked.
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-7",
    legacyHeaders: false,

    // Exclude only the Render health-check endpoint.
    skip: (req) => {
        return req.originalUrl.split("?")[0] === "/api/health";
    }
});

app.use("/api", apiLimiter);

// --------------------------------------------------
// CSRF PROTECTION
// --------------------------------------------------

function safeTokenCompare(received, expected) {
    if (typeof received !== "string" || typeof expected !== "string") {
        return false;
    }

    const receivedBuffer = Buffer.from(received);
    const expectedBuffer = Buffer.from(expected);

    if (receivedBuffer.length !== expectedBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(receivedBuffer, expectedBuffer);
}

function csrfProtection(req, res, next) {
    const safeMethods = ["GET", "HEAD", "OPTIONS"];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const receivedToken = req.get("X-CSRF-Token");
    const expectedToken = req.session.csrfToken;

    if (!safeTokenCompare(receivedToken, expectedToken)) {
        return res.status(403).json({
            success: false,
            message: "Security token is invalid or expired. Refresh the page and try again."
        });
    }

    next();
}

app.use("/api", csrfProtection);

// Generate or return the current session's CSRF token.
app.get("/api/csrf-token", (req, res) => {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    }

    res.json({
        success: true,
        csrfToken: req.session.csrfToken
    });
});

// --------------------------------------------------
// AUTHENTICATION MIDDLEWARE
// --------------------------------------------------

function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({
            success: false,
            message: "Please log in to continue."
        });
    }

    next();
}

// --------------------------------------------------
// VALIDATION HELPERS
// --------------------------------------------------

function cleanText(value, maxLength = 80) {
    if (typeof value !== "string") {
        return "";
    }

    return value.trim().slice(0, maxLength);
}

function validUsername(username) {
    return /^[a-zA-Z0-9_]{3,30}$/.test(username);
}

function validFullName(name) {
    return (
        typeof name === "string" &&
        name.trim().length >= 2 &&
        name.trim().length <= 80
    );
}

function validPassword(password) {
    return (
        typeof password === "string" &&
        password.length >= 8 &&
        password.length <= 72
    );
}

function publicUser(user) {
    return {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        createdAt: user.createdAt,
        preferences: user.preferences || {
            language: "en",
            fontSize: 16,
            highContrast: false
        }
    };
}

// --------------------------------------------------
// REGISTER API
// --------------------------------------------------

app.post("/api/register", authLimiter, async (req, res) => {
    try {
        const fullName = cleanText(req.body.fullName, 80);
        const username = cleanText(req.body.username, 30);
        const password = req.body.password;
        const confirmPassword = req.body.confirmPassword;

        if (!validFullName(fullName)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid full name."
            });
        }

        if (!validUsername(username)) {
            return res.status(400).json({
                success: false,
                message: "Username must contain 3 to 30 letters, numbers or underscores."
            });
        }

        if (!validPassword(password)) {
            return res.status(400).json({
                success: false,
                message: "Password must contain 8 to 72 characters."
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match."
            });
        }

        const database = readDatabase();

        const existingUser = database.users.find(
            user => user.username.toLowerCase() === username.toLowerCase()
        );

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "This username is already registered."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const user = {
            id: crypto.randomUUID(),
            fullName,
            username,
            passwordHash,
            createdAt: new Date().toISOString(),
            preferences: {
                language: "en",
                fontSize: 16,
                highContrast: false
            },
            progress: {
                completedLessons: [],
                points: 0
            }
        };

        database.users.push(user);

        addActivity(
            database,
            user.id,
            "Account created successfully."
        );

        writeDatabase(database);

        req.session.regenerate(error => {
            if (error) {
                console.error("Session error:", error.message);

                return res.status(500).json({
                    success: false,
                    message: "Account created, but login could not be started. Please log in."
                });
            }

            req.session.userId = user.id;
            req.session.csrfToken = crypto.randomBytes(32).toString("hex");

            res.status(201).json({
                success: true,
                message: "Registration successful.",
                user: publicUser(user),
                csrfToken: req.session.csrfToken
            });
        });
    } catch (error) {
        console.error("Registration error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to complete registration. Please try again."
        });
    }
});

// --------------------------------------------------
// LOGIN API
// --------------------------------------------------

app.post("/api/login", authLimiter, async (req, res) => {
    try {
        const username = cleanText(req.body.username, 30);
        const password = req.body.password;

        if (
            !username ||
            typeof password !== "string" ||
            password.length === 0 ||
            password.length > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter your username and password."
            });
        }

        const database = readDatabase();

        const user = database.users.find(
            item => item.username.toLowerCase() === username.toLowerCase()
        );

        // Use a dummy hash comparison for unknown usernames.
        const dummyHash =
            "$2a$12$C6UzMDM.H6dfI/f/IKcEe.7Z7Q5V7V5J9hZ5XzY9h3nV5l0Q2fG5K";

        const passwordMatches = await bcrypt.compare(
            password,
            user ? user.passwordHash : dummyHash
        );

        if (!user || !passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Incorrect username or password."
            });
        }

        req.session.regenerate(error => {
            if (error) {
                console.error("Session error:", error.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to start your session. Please try again."
                });
            }

            req.session.userId = user.id;
            req.session.csrfToken = crypto.randomBytes(32).toString("hex");

            const latestDatabase = readDatabase();

            addActivity(
                latestDatabase,
                user.id,
                "Logged in successfully."
            );

            writeDatabase(latestDatabase);

            res.json({
                success: true,
                message: "Login successful.",
                user: publicUser(user),
                csrfToken: req.session.csrfToken
            });
        });
    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to log in. Please try again."
        });
    }
});

// --------------------------------------------------
// LOGOUT API
// --------------------------------------------------

app.post("/api/logout", requireLogin, (req, res) => {
    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Unable to log out. Please try again."
            });
        }

        res.clearCookie("digisaathi.sid", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production"
        });

        res.json({
            success: true,
            message: "Logged out successfully."
        });
    });
});

// --------------------------------------------------
// LESSON PROGRESS SYNC API
// --------------------------------------------------


app.post("/api/progress/sync", requireLogin, (req, res) => {
    try {
        const lessonId = req.body.lessonId;

        // Accept only one valid lesson ID.
        if (
            !Number.isInteger(lessonId) ||
            lessonId < 1 ||
            lessonId > 12
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lesson ID."
            });
        }

        const database = readDatabase();

        const user = database.users.find(
            item => item.id === req.session.userId
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        user.progress = user.progress || {
            completedLessons: [],
            points: 0
        };

        const previous = Array.isArray(user.progress.completedLessons)
            ? user.progress.completedLessons.filter(
                id => Number.isInteger(id) && id >= 1 && id <= 12
            )
            : [];

        const merged = [...new Set([
            ...previous,
            lessonId
        ])].sort((a, b) => a - b);

        const isNewCompletion = !previous.includes(lessonId);

        user.progress.completedLessons = merged;
        user.progress.points = merged.length * 10;

        if (isNewCompletion) {
            addActivity(
                database,
                user.id,
                `Lesson ${lessonId} completed successfully.`
            );
        }

        writeDatabase(database);

        res.json({
            success: true,
            message: "Progress synchronized.",
            progress: {
                completedLessons: merged,
                totalLessons: 12,
                points: user.progress.points,
                mastery: Math.round((merged.length / 12) * 100)
            }
        });

    } catch (error) {
        console.error("Progress sync error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to synchronize progress."
        });
    }
});


// --------------------------------------------------
// DASHBOARD API
// --------------------------------------------------

app.get("/api/dashboard", requireLogin, (req, res) => {
    try {
        const database = readDatabase();

        const user = database.users.find(
            item => item.id === req.session.userId
        );

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found. Please log in again."
            });
        }

        const completedLessons = Array.isArray(
            user.progress?.completedLessons
        )
            ? user.progress.completedLessons
            : [];

        const totalLessons = 12;

        const points = Number(user.progress?.points) || 0;

        const recentActivity = database.activity
            .filter(item => item.userId === user.id)
            .slice(0, 10)
            .map(item => ({
                message: item.message,
                createdAt: item.createdAt
            }));

        const badges = [];

        if (completedLessons.length >= 1) {
            badges.push({
                id: "digital-explorer",
                name: "Digital Explorer"
            });
        }

        if (completedLessons.length >= 4) {
            badges.push({
                id: "safe-upi",
                name: "Safe UPI Practitioner"
            });
        }

        if (completedLessons.length >= 12) {
            badges.push({
                id: "cyber-guardian",
                name: "Certified Cyber Guardian"
            });
        }

        res.json({
            success: true,
            user: publicUser(user),
            progress: {
                completedLessons: completedLessons.length,
                completedLessonIds: completedLessons,
                totalLessons,
                points,
                mastery: Math.round(
                    (completedLessons.length / totalLessons) * 100
                )
            },
            badges,
            recentActivity
        });
    } catch (error) {
        console.error("Dashboard error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to load your dashboard."
        });
    }
});

// --------------------------------------------------
// USER PREFERENCES API
// --------------------------------------------------

app.post("/api/preferences", requireLogin, (req, res) => {
    try {
        const database = readDatabase();

        const user = database.users.find(
            item => item.id === req.session.userId
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const language = req.body.language;
        const fontSize = Number(req.body.fontSize);
        const highContrast = req.body.highContrast;

        if (
            language !== undefined &&
            !["en", "kn", "hi"].includes(language)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid language."
            });
        }

        if (
            req.body.fontSize !== undefined &&
            (!Number.isInteger(fontSize) || fontSize < 16 || fontSize > 26)
        ) {
            return res.status(400).json({
                success: false,
                message: "Font size must be between 16 and 26."
            });
        }

        if (
            highContrast !== undefined &&
            typeof highContrast !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid contrast preference."
            });
        }

        user.preferences = user.preferences || {};

        if (language !== undefined) {
            user.preferences.language = language;
        }

        if (req.body.fontSize !== undefined) {
            user.preferences.fontSize = fontSize;
        }

        if (highContrast !== undefined) {
            user.preferences.highContrast = highContrast;
        }

        writeDatabase(database);

        res.json({
            success: true,
            message: "Preferences saved.",
            preferences: user.preferences
        });
    } catch (error) {
        console.error("Preferences error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to save preferences."
        });
    }
});

// --------------------------------------------------
// CURRENT USER API
// --------------------------------------------------

app.get("/api/me", requireLogin, (req, res) => {
    try {
        const database = readDatabase();

        const user = database.users.find(
            item => item.id === req.session.userId
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.json({
            success: true,
            user: publicUser(user)
        });
    } catch (error) {
        console.error("Current user error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to load account information."
        });
    }
});

// --------------------------------------------------
// HEALTH CHECK
// --------------------------------------------------

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "DigiSaathi server is running."
    });
});

// --------------------------------------------------
// SERVE FRONTEND FILES
// --------------------------------------------------

app.use(express.static(PUBLIC_DIR, {
    index: "index.html",
    dotfiles: "deny"
}));

app.get("/", (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

// --------------------------------------------------
// ERROR HANDLING
// --------------------------------------------------

app.use((req, res) => {
    if (req.path.startsWith("/api/")) {
        return res.status(404).json({
            success: false,
            message: "API endpoint not found."
        });
    }

    res.status(404).send("Page not found.");
});

app.use((error, req, res, next) => {
    console.error("Unexpected server error:", error.message);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).json({
        success: false,
        message: "An unexpected server error occurred."
    });
});
// --------------------------------------------------
// START SERVER
// --------------------------------------------------

app.listen(PORT, "0.0.0.0", () => {
    console.log("---------------------------------------");
    console.log("       DIGISAATHI SERVER STARTED       ");
    console.log("---------------------------------------");
    console.log(`Port: ${PORT}`);
    console.log("Environment:", process.env.NODE_ENV || "development");
    console.log("---------------------------------------");
});
