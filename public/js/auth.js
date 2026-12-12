
/* =========================================
   DIGISAATHI - MULTILINGUAL AUTHENTICATION
   Registration, Login and Logout
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    setupRegistration();
    setupLogin();
    setupLogout();
});

/* =========================================
   TRANSLATION HELPER
========================================= */

function authText(key, fallback) {
    if (window.DigiSaathi?.translate) {
        const translated = window.DigiSaathi.translate(key);

        if (translated && translated !== key) {
            return translated;
        }
    }

    return fallback;
}

/* =========================================
   MESSAGE FUNCTION
========================================= */

function showAuthMessage(message, type = "error") {
    const messageBox =
        document.getElementById("loginMessage") ||
        document.getElementById("registerMessage") ||
        document.getElementById("authMessage");

    if (messageBox) {
        messageBox.textContent = message;
        messageBox.dataset.type = type;
        return;
    }

    if (window.DigiSaathi?.showMessage) {
        window.DigiSaathi.showMessage(message, type);
    }
}

/* =========================================
   ERROR MESSAGE HANDLING
========================================= */

function getAuthErrorMessage(error, fallbackKey, fallbackText) {
    const originalMessage =
        String(error?.message || "").toLowerCase();

    if (
        originalMessage.includes("username") &&
        (
            originalMessage.includes("exist") ||
            originalMessage.includes("taken") ||
            originalMessage.includes("registered")
        )
    ) {
        return authText(
            "auth.usernameExists",
            "This username is already taken. Please choose another."
        );
    }

    if (
        originalMessage.includes("password") &&
        originalMessage.includes("match")
    ) {
        return authText(
            "auth.passwordMismatch",
            "Passwords do not match."
        );
    }

    if (
        originalMessage.includes("username") &&
        (
            originalMessage.includes("valid") ||
            originalMessage.includes("contain")
        )
    ) {
        return authText(
            "auth.invalidUsername",
            "Username must contain 3 to 30 letters, numbers or underscores."
        );
    }

    if (
        originalMessage.includes("network") ||
        originalMessage.includes("fetch")
    ) {
        return authText(
            "messages.networkError",
            "Unable to connect. Please try again."
        );
    }

    return authText(fallbackKey, fallbackText);
}

/* =========================================
   BUTTON LOADING
========================================= */

function setButtonLoading(button, loading, originalText) {
    if (!button) return;

    button.disabled = loading;

    button.textContent = loading
        ? authText("auth.pleaseWait", "Please wait...")
        : originalText;
}

/* =========================================
   API REQUEST
========================================= */

async function sendAuthRequest(url, data) {
    if (typeof window.DigiSaathi?.apiRequest !== "function") {
        throw new Error("Application is not ready.");
    }

    return await window.DigiSaathi.apiRequest(url, {
        method: "POST",
        body: data
    });
}

/* =========================================
   REGISTRATION
========================================= */

function setupRegistration() {
    const form = document.getElementById("registerForm");

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const fullName =
            form.elements.fullName.value.trim();

        const username =
            form.elements.username.value.trim();

        const password =
            form.elements.password.value;

        const confirmPassword =
            form.elements.confirmPassword.value;

        const submitButton = form.querySelector(
            'button[type="submit"]'
        );

        const originalText = authText(
            "auth.createAccount",
            "Create Account"
        );

        // Required fields
        if (!fullName || !username || !password || !confirmPassword) {
            showAuthMessage(
                authText(
                    "auth.requiredFields",
                    "Please fill in all required fields."
                )
            );
            return;
        }

        // Full name validation
        if (fullName.length < 2 || fullName.length > 80) {
            showAuthMessage(
                "Please enter a name containing 2 to 80 characters."
            );
            return;
        }

        // Username validation
        const usernamePattern = /^[A-Za-z0-9_]{3,30}$/;

        if (!usernamePattern.test(username)) {
            showAuthMessage(
                authText(
                    "auth.invalidUsername",
                    "Username must contain 3 to 30 letters, numbers or underscores."
                )
            );
            return;
        }

        // Password length validation
        if (password.length < 8 || password.length > 72) {
            showAuthMessage(
                authText(
                    "auth.passwordLength",
                    "Password must contain 8 to 72 characters."
                )
            );
            return;
        }

        // Confirm password validation
        if (password !== confirmPassword) {
            showAuthMessage(
                authText(
                    "auth.passwordMismatch",
                    "Passwords do not match."
                )
            );
            return;
        }

        setButtonLoading(submitButton, true, originalText);

        try {
            // IMPORTANT:
            // Send confirmPassword also.
            const result = await sendAuthRequest("/api/register", {
                fullName,
                username,
                password,
                confirmPassword
            });

            if (result.csrfToken && window.DigiSaathi) {
                window.DigiSaathi.csrfToken = result.csrfToken;
            }

            showAuthMessage(
                authText(
                    "auth.registrationSuccess",
                    "Registration successful!"
                ),
                "success"
            );

            form.reset();

            setTimeout(() => {
                window.location.href = "/login.html";
            }, 1200);

        } catch (error) {
            console.error("Registration error:", error);

            showAuthMessage(
                getAuthErrorMessage(
                    error,
                    "auth.registrationFailed",
                    "Registration failed. Please try again."
                )
            );

        } finally {
            setButtonLoading(submitButton, false, originalText);
        }
    });
}

/* =========================================
   LOGIN
========================================= */

function setupLogin() {
    const form = document.getElementById("loginForm");

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const username =
            form.elements.username.value.trim();

        const password =
            form.elements.password.value;

        const submitButton = form.querySelector(
            'button[type="submit"]'
        );

        const originalText = authText(
            "auth.loginButton",
            "Login"
        );

        if (!username || !password) {
            showAuthMessage(
                authText(
                    "auth.loginRequired",
                    "Please enter your username and password."
                )
            );
            return;
        }

        setButtonLoading(submitButton, true, originalText);

        try {
            const result = await sendAuthRequest("/api/login", {
                username,
                password
            });

            if (result.csrfToken && window.DigiSaathi) {
                window.DigiSaathi.csrfToken = result.csrfToken;
            }

            showAuthMessage(
                authText(
                    "auth.loginSuccess",
                    "Login successful!"
                ),
                "success"
            );

            setTimeout(() => {
                window.location.href =
                    result.redirect || "/dashboard.html";
            }, 700);

        } catch (error) {
            console.error("Login error:", error);

            showAuthMessage(
                getAuthErrorMessage(
                    error,
                    "auth.invalidCredentials",
                    "Incorrect username or password."
                )
            );

        } finally {
            setButtonLoading(submitButton, false, originalText);
        }
    });
}

/* =========================================
   LOGOUT
========================================= */

function setupLogout() {
    const logoutButtons = document.querySelectorAll(
        "[data-auth-logout]"
    );

    logoutButtons.forEach((button) => {
        button.addEventListener("click", async () => {
            const confirmed = window.confirm(
                authText(
                    "auth.logoutConfirm",
                    "Are you sure you want to log out?"
                )
            );

            if (!confirmed) return;

            button.disabled = true;

            try {
                await sendAuthRequest("/api/logout", {});

                window.location.href = "/login.html";

            } catch (error) {
                console.error("Logout error:", error);

                showAuthMessage(
                    getAuthErrorMessage(
                        error,
                        "auth.logoutFailed",
                        "Unable to log out. Please try again."
                    )
                );

                button.disabled = false;
            }
        });
    });
}
