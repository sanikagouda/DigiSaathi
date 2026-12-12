
/* =====================================================
   DIGISAATHI - COMMON APPLICATION JAVASCRIPT
   Global language support: English, Kannada and Hindi
===================================================== */

"use strict";

const DigiSaathi = {
    language: "en",
    translations: {},
    csrfToken: "",
    messageTimeout: null,
    supportedLanguages: ["en", "kn", "hi"],

    async init() {
        this.setupNavigation();

        await this.loadSavedLanguage();

        this.setupLanguageSelector();
        this.setupLogoutButtons();

        this.updateLanguage();

        await this.loadCSRFToken();
    },

    // ---------------- NAVIGATION ----------------

    setupNavigation() {
        const menuToggle = document.getElementById("menuToggle");
        const navigation = document.getElementById("navigation");

        if (!menuToggle || !navigation) return;

        menuToggle.addEventListener("click", () => {
            navigation.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(navigation.classList.contains("open"))
            );
        });
    },

    // ---------------- LANGUAGE ----------------

    async loadSavedLanguage() {
        let savedLanguage = "en";

        try {
            savedLanguage =
                localStorage.getItem("digisaathi_language") || "en";
        } catch (error) {
            console.warn("Could not read saved language preference.");
        }

        if (!this.supportedLanguages.includes(savedLanguage)) {
            savedLanguage = "en";
        }

        this.language = savedLanguage;

        await this.loadTranslations();
    },

    async loadTranslations() {
        try {
            const response = await fetch(
                `/locales/${this.language}.json`,
                { cache: "no-store" }
            );

            if (!response.ok) {
                throw new Error(
                    `Unable to load /locales/${this.language}.json`
                );
            }

            this.translations = await response.json();

        } catch (error) {
            console.error("Translation loading error:", error);

            this.language = "en";

            try {
                const response = await fetch(
                    "/locales/en.json",
                    { cache: "no-store" }
                );

                if (!response.ok) {
                    throw new Error("English translations unavailable.");
                }

                this.translations = await response.json();

            } catch (fallbackError) {
                console.error(
                    "Could not load fallback translations:",
                    fallbackError
                );

                this.translations = {};
            }
        }
    },

    setupLanguageSelector() {
        const selector = document.getElementById("languageSelect");

        if (!selector || selector.dataset.languageInitialized === "true") {
            return;
        }

        selector.dataset.languageInitialized = "true";
        selector.value = this.language;

        selector.addEventListener("change", async () => {
            const selectedLanguage = selector.value;

            if (!this.supportedLanguages.includes(selectedLanguage)) {
                selector.value = this.language;
                return;
            }

            if (selectedLanguage === this.language) return;

            this.language = selectedLanguage;

            await this.loadTranslations();

            try {
                localStorage.setItem(
                    "digisaathi_language",
                    this.language
                );
            } catch (error) {
                console.warn("Could not save language preference.");
            }

            selector.value = this.language;

            this.updateLanguage();

            // Save preference on the server if the user is logged in.
            await this.savePreferences();

            this.showMessage(
                this.getLanguageChangedMessage(),
                "success"
            );
        });
    },

    getLanguageChangedMessage() {
        const messages = {
            en: "Language changed successfully.",
            kn: "ಭಾಷೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ.",
            hi: "भाषा सफलतापूर्वक बदल दी गई है।"
        };

        return messages[this.language] || messages.en;
    },

    // Get a translation using a key such as "home.heroTitle".
    translate(key) {
        if (!key) return "";

        const keys = key.split(".");
        let result = this.translations;

        for (const part of keys) {
            if (
                result === null ||
                typeof result !== "object" ||
                !Object.prototype.hasOwnProperty.call(result, part)
            ) {
                return key;
            }

            result = result[part];
        }

        return typeof result === "string" ? result : key;
    },

    // Translate all elements marked with data-i18n attributes.
    updateLanguage() {
        document.documentElement.lang = this.language;

        const selector = document.getElementById("languageSelect");

        if (selector) {
            selector.value = this.language;
        }

        // Translate page text.
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            const translated = this.translate(key);

            if (translated !== key) {
                element.textContent = translated;
            }
        });

        // Translate input placeholders.
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            const translated = this.translate(key);

            if (translated !== key) {
                element.placeholder = translated;
            }
        });

        // Translate title attributes.
        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            const key = element.dataset.i18nTitle;
            const translated = this.translate(key);

            if (translated !== key) {
                element.title = translated;
            }
        });

        // Translate accessibility labels.
        document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
            const key = element.dataset.i18nAriaLabel;
            const translated = this.translate(key);

            if (translated !== key) {
                element.setAttribute("aria-label", translated);
            }
        });

        // Translate image alternative text.
        document.querySelectorAll("[data-i18n-alt]").forEach(element => {
            const key = element.dataset.i18nAlt;
            const translated = this.translate(key);

            if (translated !== key) {
                element.alt = translated;
            }
        });

        // Translate input and button values.
        document.querySelectorAll("[data-i18n-value]").forEach(element => {
            const key = element.dataset.i18nValue;
            const translated = this.translate(key);

            if (translated !== key) {
                element.value = translated;
            }
        });

        // Translate the document title when a key is provided.
        const titleElement = document.querySelector("[data-i18n-document-title]");

        if (titleElement) {
            const key = titleElement.dataset.i18nDocumentTitle;
            const translated = this.translate(key);

            if (translated !== key) {
                document.title = translated;
            }
        }

        // Notify page-specific JavaScript files.
        document.dispatchEvent(
            new CustomEvent("digisaathi:languageChanged", {
                detail: {
                    language: this.language,
                    translations: this.translations
                }
            })
        );
    },

    // ---------------- CSRF SECURITY ----------------

    async loadCSRFToken() {
        try {
            const response = await fetch("/api/csrf-token", {
                method: "GET",
                credentials: "same-origin"
            });

            if (!response.ok) {
                throw new Error("Could not obtain security token.");
            }

            const data = await response.json();

            this.csrfToken = data.csrfToken || data.token || "";

        } catch (error) {
            console.warn(
                "Could not load security token:",
                error.message
            );
        }
    },

    setCSRFToken(token) {
        if (typeof token === "string") {
            this.csrfToken = token;
        }
    },

    // ---------------- API REQUESTS ----------------

    async apiRequest(url, options = {}) {
        const method = (options.method || "GET").toUpperCase();

        const headers = {
            ...(options.headers || {})
        };

        let body = options.body;

        if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
            if (!this.csrfToken) {
                await this.loadCSRFToken();
            }

            if (this.csrfToken) {
                headers["X-CSRF-Token"] = this.csrfToken;
            }
        }

        if (
            body &&
            !(body instanceof FormData) &&
            typeof body !== "string"
        ) {
            headers["Content-Type"] = "application/json";
            body = JSON.stringify(body);
        }

        const response = await fetch(url, {
            ...options,
            method,
            headers,
            body,
            credentials: "same-origin"
        });

        let data = {};

        try {
            data = await response.json();
        } catch (error) {
            data = {};
        }

        if (data.csrfToken) {
            this.setCSRFToken(data.csrfToken);
        }

        if (!response.ok) {
            throw new Error(
                data.message || this.translate("messages.serverError")
            );
        }

        return data;
    },

    // ---------------- USER AUTHENTICATION ----------------

    async getCurrentUser() {
        try {
            return await this.apiRequest("/api/me");
        } catch (error) {
            return null;
        }
    },

    async requireLogin() {
        const user = await this.getCurrentUser();

        if (!user) {
            window.location.href = "/login.html";
            return null;
        }

        return user;
    },

    setupLogoutButtons() {
        const buttons = document.querySelectorAll(
            "[data-logout], [data-auth-logout]"
        );

        buttons.forEach(button => {
            if (button.dataset.logoutInitialized === "true") {
                return;
            }

            button.dataset.logoutInitialized = "true";

            button.addEventListener("click", async () => {
                const messages = {
                    en: "Are you sure you want to log out?",
                    kn: "ನೀವು ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಬಯಸುವಿರಾ?",
                    hi: "क्या आप लॉग आउट करना चाहते हैं?"
                };

                const confirmed = window.confirm(
                    messages[this.language] || messages.en
                );

                if (!confirmed) return;

                try {
                    await this.apiRequest("/api/logout", {
                        method: "POST"
                    });

                    this.csrfToken = "";
                    window.location.href = "/index.html";

                } catch (error) {
                    this.showMessage(error.message, "error");
                }
            });
        });
    },

    // ---------------- APPLICATION MESSAGES ----------------

    showMessage(message, type = "info") {
        let messageBox = document.getElementById("appMessage");

        if (!messageBox) {
            messageBox = document.createElement("div");

            messageBox.id = "appMessage";
            messageBox.className = "app-message";
            messageBox.setAttribute("role", "status");
            messageBox.setAttribute("aria-live", "polite");

            document.body.appendChild(messageBox);
        }

        messageBox.textContent = message;
        messageBox.dataset.type = type;
        messageBox.style.display = "block";

        if (this.messageTimeout) {
            clearTimeout(this.messageTimeout);
        }

        this.messageTimeout = setTimeout(() => {
            messageBox.style.display = "none";
        }, 3500);
    },

    // ---------------- SAVE PREFERENCES ----------------
    async savePreferences() {
        try {
            // Check whether the user is logged in.
            const user = await this.getCurrentUser();
            // Guests can still save their language locally.
            if (!user) {
                return;
            }
            // Save preferences for logged-in users.
            await this.apiRequest("/api/preferences", {
                method: "POST",
                body: {
                    language: this.language,
                    highContrast: document.body.classList.contains("high-contrast")
                }
            });
        } catch (error) {
            console.warn("Could not save server preferences:", error.message);
        }
    }
};



// Make available to other scripts.
window.DigiSaathi = DigiSaathi;


// Initialize after the HTML document has loaded.
document.addEventListener("DOMContentLoaded", () => {
    DigiSaathi.init();
});
