
/* ==========================================
   DIGISAATHI - ACCESSIBILITY SETTINGS
   Features:
   1. Increase font size
   2. Decrease font size
   3. Reset font size
   4. High contrast mode
   5. Save preferences in localStorage
========================================== */

(() => {
    "use strict";

    const DEFAULT_FONT_SIZE = 17;
    const MIN_FONT_SIZE = 16;
    const MAX_FONT_SIZE = 26;
    const FONT_STEP = 2;

    const STORAGE_KEY = "digisaathi_accessibility";

    let currentFontSize = DEFAULT_FONT_SIZE;
    let highContrastEnabled = false;

    // Get HTML elements
    function getElements() {
        return {
            increaseFont: document.getElementById("increaseFont"),
            decreaseFont: document.getElementById("decreaseFont"),
            resetFont: document.getElementById("resetFont"),
            contrastToggle: document.getElementById("contrastToggle")
        };
    }

    // Save accessibility preferences
    function saveAccessibilitySettings() {
        const settings = {
            fontSize: currentFontSize,
            highContrast: highContrastEnabled
        };

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );
        } catch (error) {
            console.warn(
                "Could not save accessibility settings:",
                error
            );
        }

        // Also save preferences to the account when available
        if (window.DigiSaathi &&
            typeof window.DigiSaathi.savePreferences === "function") {

            window.DigiSaathi.savePreferences().catch(() => {
                // Local preferences still work if the user is logged out.
            });
        }
    }

    // Apply font size
    function applyFontSize() {
        document.documentElement.style.setProperty(
            "--font-size",
            currentFontSize + "px"
        );

        document.body.classList.toggle(
            "large-font",
            currentFontSize > DEFAULT_FONT_SIZE
        );

        updateButtonStates();
    }

    // Apply high contrast mode
    function applyHighContrast() {
        document.body.classList.toggle(
            "high-contrast",
            highContrastEnabled
        );

        const elements = getElements();

        if (elements.contrastToggle) {
            elements.contrastToggle.setAttribute(
                "aria-pressed",
                String(highContrastEnabled)
            );

            elements.contrastToggle.textContent =
                highContrastEnabled
                    ? "Normal Contrast"
                    : "High Contrast";
        }
    }

    // Update accessibility button states
    function updateButtonStates() {
        const elements = getElements();

        if (elements.increaseFont) {
            elements.increaseFont.disabled =
                currentFontSize >= MAX_FONT_SIZE;
        }

        if (elements.decreaseFont) {
            elements.decreaseFont.disabled =
                currentFontSize <= MIN_FONT_SIZE;
        }

        if (elements.resetFont) {
            elements.resetFont.setAttribute(
                "aria-label",
                "Reset font size to default"
            );
        }
    }

    // Increase font size
    function increaseFontSize() {
        if (currentFontSize < MAX_FONT_SIZE) {
            currentFontSize = Math.min(
                currentFontSize + FONT_STEP,
                MAX_FONT_SIZE
            );

            applyFontSize();
            saveAccessibilitySettings();
        }
    }

    // Decrease font size
    function decreaseFontSize() {
        if (currentFontSize > MIN_FONT_SIZE) {
            currentFontSize = Math.max(
                currentFontSize - FONT_STEP,
                MIN_FONT_SIZE
            );

            applyFontSize();
            saveAccessibilitySettings();
        }
    }

    // Reset font size
    function resetFontSize() {
        currentFontSize = DEFAULT_FONT_SIZE;

        applyFontSize();
        saveAccessibilitySettings();
    }

    // Toggle high contrast mode
    function toggleHighContrast() {
        highContrastEnabled = !highContrastEnabled;

        applyHighContrast();
        saveAccessibilitySettings();
    }

    // Load saved preferences
    function loadAccessibilitySettings() {
        try {
            const savedSettings = localStorage.getItem(STORAGE_KEY);

            if (savedSettings) {
                const settings = JSON.parse(savedSettings);

                if (typeof settings.fontSize === "number") {
                    currentFontSize = Math.min(
                        MAX_FONT_SIZE,
                        Math.max(MIN_FONT_SIZE, settings.fontSize)
                    );
                }

                if (typeof settings.highContrast === "boolean") {
                    highContrastEnabled = settings.highContrast;
                }
            }
        } catch (error) {
            console.warn(
                "Could not load accessibility settings:",
                error
            );

            currentFontSize = DEFAULT_FONT_SIZE;
            highContrastEnabled = false;
        }

        applyFontSize();
        applyHighContrast();
    }

    // Connect buttons to their functions
    function setupAccessibilityButtons() {
        const elements = getElements();

        if (elements.increaseFont) {
            elements.increaseFont.addEventListener(
                "click",
                increaseFontSize
            );
        }

        if (elements.decreaseFont) {
            elements.decreaseFont.addEventListener(
                "click",
                decreaseFontSize
            );
        }

        if (elements.resetFont) {
            elements.resetFont.addEventListener(
                "click",
                resetFontSize
            );
        }

        if (elements.contrastToggle) {
            elements.contrastToggle.addEventListener(
                "click",
                toggleHighContrast
            );
        }
    }

    // Initialize accessibility settings
    function initAccessibility() {
        loadAccessibilitySettings();
        setupAccessibilityButtons();
    }

    // Start after the HTML document is ready
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initAccessibility
        );
    } else {
        initAccessibility();
    }

    // Make functions available to other project scripts
    window.DigiSaathiAccessibility = {
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        toggleHighContrast,
        getSettings: function () {
            return {
                fontSize: currentFontSize,
                highContrast: highContrastEnabled
            };
        }
    };

})();
