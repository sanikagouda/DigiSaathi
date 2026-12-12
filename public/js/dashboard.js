
/* =========================================
   DIGISAATHI - DASHBOARD
   Multilingual user information, progress
   badges and recent activity
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeDashboard();
    applyGovernmentCardTranslations();

    document.addEventListener(
        "digisaathi:languageChanged",
        () => {
            refreshDashboardLanguage();
            applyGovernmentCardTranslations();
        }
    );
});
let dashboardData = {
    user: null,
    progress: {},
    badges: {},
    recentActivity: []
};

/* =========================================
   TRANSLATION HELPER
========================================= */

function dashboardText(key, fallback) {
    if (window.DigiSaathi &&
        typeof window.DigiSaathi.translate === "function") {

        const translated = window.DigiSaathi.translate(key);

        if (translated && translated !== key) {
            return translated;
        }
    }

    return fallback;
}

/* =========================================
   INITIALIZE DASHBOARD
========================================= */

async function initializeDashboard() {
    try {
        const response = await window.DigiSaathi.apiRequest(
            "/api/dashboard"
        );

        if (!response || !response.user) {
            throw new Error("Unable to load dashboard information.");
        }

        dashboardData.user = response.user;
        dashboardData.progress = response.progress || {};
        dashboardData.badges = response.badges || {};
        dashboardData.recentActivity =
            response.recentActivity || [];

        renderDashboard();

    } catch (error) {
        console.error("Dashboard error:", error);

        const message = document.getElementById(
            "dashboardMessage"
        );

        if (message) {
            message.textContent = dashboardText(
                "dashboard.loadError",
                "Unable to load your dashboard. Please log in again."
            );
        }

        if (
            error.message &&
            /unauthorized|authentication|login required/i.test(
                error.message
            )
        ) {
            window.location.href = "/login.html";
        }
    }
}

/* =========================================
   RENDER ALL DASHBOARD CONTENT
========================================= */

function renderDashboard() {
    displayUser(dashboardData.user || {});
    displayProgress(dashboardData.progress || {});
    displayBadges(dashboardData.badges || {});
    displayRecentActivity(
        dashboardData.recentActivity || []
    );
}

/* =========================================
   REFRESH AFTER LANGUAGE CHANGE
========================================= */

function refreshDashboardLanguage() {
    applyGovernmentCardTranslations();
    if (!dashboardData.user) return;

    renderDashboard();
}

/* =========================================
   DISPLAY USER INFORMATION
========================================= */

function displayUser(user) {
    const nameElement = document.getElementById("userName");

    if (nameElement) {
        nameElement.textContent =
            user.fullName || user.username || "Learner";
    }

    const message = document.getElementById(
        "dashboardMessage"
    );

    if (message) {
        message.textContent = dashboardText(
            "dashboard.startMessage",
            "Your digital safety journey starts here!"
        );
    }
}

/* =========================================
   DISPLAY LEARNING PROGRESS
========================================= */

function displayProgress(progress) {
    const totalLessons = 12;

    const completed = Math.min(
        totalLessons,
        Math.max(0, Number(progress.completedLessons) || 0)
    );

    const points = Math.max(
        0,
        Number(progress.points) || 0
    );

    const mastery = Math.round(
        (completed / totalLessons) * 100
    );

    setText("completedLessons", completed);
    setText("totalLessons", totalLessons);
    setText("pointsValue", points);
    setText("masteryPercent", mastery + "%");

    const progressText = dashboardText(
        "dashboard.progressFormat",
        "{completed} / {total} completed"
    )
        .replace("{completed}", completed)
        .replace("{total}", totalLessons);

    setText("progressText", progressText);

    const progressBar = document.getElementById(
        "progressBar"
    );

    if (progressBar) {
        progressBar.style.width = mastery + "%";
    }

    const progressContainer = document.getElementById(
        "progressBarContainer"
    );

    if (progressContainer) {
        progressContainer.setAttribute(
            "aria-valuenow",
            completed
        );
    }
}

/* =========================================
   DISPLAY BADGES
========================================= */

function displayBadges(badges) {
    const badgeList = document.getElementById("badgeList");

    if (!badgeList) return;

    const badgeDetails = [
        {
            key: "digitalExplorer",
            nameKey: "dashboard.digitalExplorer",
            name: "Digital Explorer",
            icon: "🌱",
            descriptionKey:
                "dashboard.digitalExplorerDescription",
            description:
                "Complete your first learning lesson."
        },
        {
            key: "safeUPIPractitioner",
            nameKey: "dashboard.safeUPI",
            name: "Safe UPI Practitioner",
            icon: "💳",
            descriptionKey:
                "dashboard.safeUPIDescription",
            description:
                "Complete the UPI safety lesson."
        },
        {
            key: "cyberGuardian",
            nameKey: "dashboard.cyberGuardian",
            name: "Certified Cyber Guardian",
            icon: "🛡️",
            descriptionKey:
                "dashboard.cyberGuardianDescription",
            description:
                "Complete all 12 learning lessons."
        }
    ];

    badgeList.innerHTML = "";

    badgeDetails.forEach((badge) => {
        const unlocked = badges[badge.key] === true;

        const card = document.createElement("article");
        card.className = "badge-card";

        const icon = document.createElement("div");
        icon.className = "badge-icon";
        icon.textContent = badge.icon;

        const title = document.createElement("h3");
        title.textContent = dashboardText(
            badge.nameKey,
            badge.name
        );

        const description = document.createElement("p");
        description.textContent = dashboardText(
            badge.descriptionKey,
            badge.description
        );

        const status = document.createElement("span");
        status.className = "badge-status";

        status.textContent = unlocked
            ? dashboardText(
                "dashboard.unlocked",
                "✓ Unlocked"
            )
            : dashboardText(
                "dashboard.notUnlocked",
                "Not unlocked"
            );

        if (unlocked) {
            card.classList.add("unlocked");
        }

        card.append(icon, title, description, status);
        badgeList.appendChild(card);
    });
}

/* =========================================
   RECENT ACTIVITY
========================================= */

function displayRecentActivity(activities) {
    const activityContainer = document.getElementById(
        "recentActivity"
    );

    if (!activityContainer) return;

    activityContainer.innerHTML = "";

    if (!Array.isArray(activities) || activities.length === 0) {
        const message = document.createElement("p");

        message.textContent = dashboardText(
            "dashboard.noActivity",
            "No learning activity yet. Start your first lesson!"
        );

        const link = document.createElement("a");
        link.href = "/lessons.html";
        link.className = "primary-button";

        link.textContent = dashboardText(
            "dashboard.startLearning",
            "Start Learning"
        );

        activityContainer.append(message, link);
        return;
    }

    activities.slice(0, 5).forEach((activity) => {
        const item = document.createElement("div");
        item.className = "activity-item";

        const title = document.createElement("h3");

        title.textContent =
            activity.title ||
            dashboardText(
                "dashboard.learningActivity",
                "Learning activity"
            );

        const date = document.createElement("p");

        date.textContent = activity.date
            ? new Date(activity.date).toLocaleDateString(
                getDateLocale()
            )
            : dashboardText(
                "dashboard.recentlyCompleted",
                "Recently completed"
            );

        item.append(title, date);
        activityContainer.appendChild(item);
    });
}

/* =========================================
   DATE LANGUAGE
========================================= */

function getDateLocale() {
    const language = window.DigiSaathi?.language || "en";

    const locales = {
        en: "en-IN",
        kn: "kn-IN",
        hi: "hi-IN"
    };

    return locales[language] || "en-IN";
}

/* =========================================
   COMMON TEXT HELPER
========================================= */

function setText(elementId, value) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = value;
    }
}
/* =========================================
   GOVERNMENT SERVICES CARD TRANSLATIONS
========================================= */

function applyGovernmentCardTranslations() {
    const language =
        window.DigiSaathi?.language ||
        localStorage.getItem("digisaathi_language") ||
        "en";

    const translations = {
        en: {
            title: "Government Services Lab",
            description:
                "Learn how to access Indian government services through safe interactive demonstrations.",
            button: "Explore Government Services →"
        },

        kn: {
            title: "ಸರ್ಕಾರಿ ಸೇವೆಗಳ ಕಲಿಕಾ ಕೇಂದ್ರ",
            description:
                "ಸುರಕ್ಷಿತ ಸಂವಾದಾತ್ಮಕ ಪ್ರದರ್ಶನಗಳ ಮೂಲಕ ಭಾರತೀಯ ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಬಳಸುವುದನ್ನು ಕಲಿಯಿರಿ.",
            button: "ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ →"
        },

        hi: {
            title: "सरकारी सेवा प्रयोगशाला",
            description:
                "सुरक्षित इंटरैक्टिव प्रदर्शन के माध्यम से भारतीय सरकारी सेवाओं का उपयोग करना सीखें।",
            button: "सरकारी सेवाएँ देखें →"
        }
    };

    const selected = translations[language] || translations.en;

    document.querySelectorAll("[data-gov-card]").forEach(element => {
        const key = element.dataset.govCard;

        if (selected[key]) {
            element.textContent = selected[key];
        }
    });
}

/* =========================================
   GLOBAL DASHBOARD FUNCTION
========================================= */

window.DigiSaathiDashboard = {
    initializeDashboard,
    renderDashboard,
    displayUser,
    displayProgress,
    displayBadges,
    displayRecentActivity
};
