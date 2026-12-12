
(() => {
    "use strict";

    /* =====================================================
       DIGISAATHI - MULTILINGUAL SCAM CHECKER
       Languages: English, Kannada and Hindi

       Educational checker only.
       It cannot guarantee whether a message is genuine
       or fraudulent.
    ===================================================== */

    // -----------------------------------------------------
    // 1. TRANSLATIONS
    // -----------------------------------------------------

    const translations = {
        en: {
            empty: "Please enter a sample message to check.",
            tooLong: "The message is too long. Please use a shorter sample.",
            high: "HIGH RISK",
            medium: "MEDIUM RISK",
            low: "LOWER RISK",

            highDescription:
                "This message contains several suspicious warning signs. Do not click links or share private information.",

            mediumDescription:
                "This message contains some suspicious signs. Verify it carefully using an official source.",

            lowDescription:
                "No common warning words were detected. This does not prove that the message is safe.",

            safeAdvice: [
                "Do not share OTPs, passwords or UPI PINs.",
                "Do not click unexpected links.",
                "Never install apps requested by unknown callers.",
                "Verify messages through official websites or phone numbers.",
                "Ask a trusted person for help if you are unsure."
            ],

            noRisk:
                "No matching warning words were found. Stay alert because scams can use different wording.",

            privacy:
                "Privacy reminder: Never enter actual OTPs, passwords, bank details or other personal information.",

            clear: "Message cleared.",
            unknownLink: "A shortened or suspicious-looking link was detected.",
            urgent: "Urgent or threatening language was detected.",
            money: "A prize, lottery or unexpected money offer was detected.",
            secret: "The message appears to request confidential information.",
            account: "The message mentions account blocking, KYC or verification."
        },

        kn: {
            empty: "ಪರಿಶೀಲಿಸಲು ಒಂದು ಮಾದರಿ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.",
            tooLong: "ಸಂದೇಶ ತುಂಬಾ ಉದ್ದವಾಗಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕ ಮಾದರಿಯನ್ನು ಬಳಸಿ.",
            high: "ಹೆಚ್ಚಿನ ಅಪಾಯ",
            medium: "ಮಧ್ಯಮ ಅಪಾಯ",
            low: "ಕಡಿಮೆ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು",

            highDescription:
                "ಈ ಸಂದೇಶದಲ್ಲಿ ಹಲವು ಅನುಮಾನಾಸ್ಪದ ಸೂಚನೆಗಳಿವೆ. ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ ಅಥವಾ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",

            mediumDescription:
                "ಈ ಸಂದೇಶದಲ್ಲಿ ಕೆಲವು ಅನುಮಾನಾಸ್ಪದ ಸೂಚನೆಗಳಿವೆ. ಅಧಿಕೃತ ಮೂಲದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.",

            lowDescription:
                "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಪದಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಈ ಸಂದೇಶ ಸುರಕ್ಷಿತವೆಂದು ಖಚಿತಪಡಿಸಲಾಗುವುದಿಲ್ಲ.",

            safeAdvice: [
                "OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಅನಿರೀಕ್ಷಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
                "ಅಪರಿಚಿತರು ಸೂಚಿಸಿದ ಆಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.",
                "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.",
                "ಅನುಮಾನವಿದ್ದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯ ಸಹಾಯ ಪಡೆಯಿರಿ."
            ],

            noRisk:
                "ಹೊಂದುವ ಎಚ್ಚರಿಕೆ ಪದಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.",

            privacy:
                "ಗೌಪ್ಯತೆ ಸೂಚನೆ: ನಿಜವಾದ OTP, ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ.",

            clear: "ಸಂದೇಶವನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.",
            unknownLink: "ಸಂಕ್ಷಿಪ್ತ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಕಂಡುಬಂದಿದೆ.",
            urgent: "ತುರ್ತು ಅಥವಾ ಬೆದರಿಕೆಯ ಭಾಷೆ ಕಂಡುಬಂದಿದೆ.",
            money: "ಬಹುಮಾನ, ಲಾಟರಿ ಅಥವಾ ಅನಿರೀಕ್ಷಿತ ಹಣದ ಆಫರ್ ಕಂಡುಬಂದಿದೆ.",
            secret: "ರಹಸ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವ ಸಾಧ್ಯತೆ ಇದೆ.",
            account: "ಖಾತೆ ನಿರ್ಬಂಧ, KYC ಅಥವಾ ಪರಿಶೀಲನೆಯ ಉಲ್ಲೇಖ ಕಂಡುಬಂದಿದೆ."
        },

        hi: {
            empty: "जाँचने के लिए एक नमूना संदेश दर्ज करें।",
            tooLong: "संदेश बहुत लंबा है। कृपया छोटा नमूना उपयोग करें।",
            high: "उच्च जोखिम",
            medium: "मध्यम जोखिम",
            low: "कम चेतावनी संकेत",

            highDescription:
                "इस संदेश में कई संदिग्ध संकेत हैं। लिंक पर क्लिक न करें और निजी जानकारी साझा न करें।",

            mediumDescription:
                "इस संदेश में कुछ संदिग्ध संकेत हैं। आधिकारिक स्रोत से इसकी जाँच करें।",

            lowDescription:
                "सामान्य चेतावनी वाले शब्द नहीं मिले। इसका मतलब यह नहीं है कि संदेश सुरक्षित है।",

            safeAdvice: [
                "OTP, पासवर्ड या UPI PIN साझा न करें।",
                "अनजान लिंक पर क्लिक न करें।",
                "अनजान कॉल करने वालों के कहने पर ऐप इंस्टॉल न करें।",
                "आधिकारिक वेबसाइट या फोन नंबर से जानकारी जाँचें।",
                "संदेह होने पर किसी भरोसेमंद व्यक्ति से मदद लें।"
            ],

            noRisk:
                "कोई मेल खाने वाला चेतावनी शब्द नहीं मिला। फिर भी सावधान रहें।",

            privacy:
                "गोपनीयता सूचना: असली OTP, पासवर्ड, बैंक विवरण या निजी जानकारी दर्ज न करें।",

            clear: "संदेश साफ कर दिया गया।",
            unknownLink: "छोटा या संदिग्ध लिंक पाया गया।",
            urgent: "तत्काल कार्रवाई या धमकी वाली भाषा मिली।",
            money: "इनाम, लॉटरी या अचानक पैसे मिलने का प्रस्ताव मिला।",
            secret: "गोपनीय जानकारी माँगने का संकेत मिला।",
            account: "खाता बंद होने, KYC या सत्यापन का उल्लेख मिला।"
        }
    };


    // -----------------------------------------------------
    // 2. WARNING KEYWORDS
    // -----------------------------------------------------

    const keywordGroups = {
        secret: [
            "otp",
            "one time password",
            "upi pin",
            "atm pin",
            "password",
            "share your pin",
            "verification code",
            "security code",

            "ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಿ",
            "ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಿ",
            "ಗುಪ್ತ ಸಂಖ್ಯೆ",
            "ಒಟಿಪಿ",
            "ಪಾಸ್‌ವರ್ಡ್",

            "पासवर्ड",
            "ओटीपी",
            "पिन साझा",
            "गुप्त कोड"
        ],

        money: [
            "lottery",
            "won",
            "winner",
            "prize",
            "reward",
            "free money",
            "cashback",
            "claim money",

            "ಬಹುಮಾನ",
            "ಲಾಟರಿ",
            "ನೀವು ಗೆದ್ದಿದ್ದೀರಿ",
            "ಉಚಿತ ಹಣ",

            "इनाम",
            "लॉटरी",
            "आप जीत गए",
            "मुफ्त पैसे",
            "पुरस्कार"
        ],

        urgent: [
            "urgent",
            "immediately",
            "act now",
            "within 24 hours",
            "last chance",
            "account suspended",
            "click now",

            "ತಕ್ಷಣ",
            "ತುರ್ತು",
            "ಇಂದೇ",
            "ಈಗಲೇ",
            "ತಕ್ಷಣ ಕ್ರಮ",

            "तुरंत",
            "जल्दी करें",
            "अभी क्लिक करें",
            "आखिरी मौका",
            "तत्काल कार्रवाई"
        ],

        account: [
            "kyc",
            "verify your account",
            "account blocked",
            "account will be blocked",
            "electricity bill",
            "electricity disconnected",
            "bank verification",
            "update your account",

            "ಕೆವೈಸಿ",
            "ಖಾತೆ ನಿರ್ಬಂಧ",
            "ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತ",
            "ಖಾತೆ ಪರಿಶೀಲನೆ",
            "ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್",

            "खाता बंद",
            "खाता ब्लॉक",
            "बिजली कनेक्शन",
            "केवाईसी",
            "खाता सत्यापन",
            "खाता अपडेट"
        ]
    };


    // -----------------------------------------------------
    // 3. SUSPICIOUS LINK PATTERNS
    // -----------------------------------------------------

    const suspiciousLinkPatterns = [
        /bit\.ly/i,
        /tinyurl\.com/i,
        /t\.co\//i,
        /is\.gd/i,
        /cutt\.ly/i,
        /shorturl\.at/i,
        /free[-.]?gift/i,
        /claim[-.]?prize/i
    ];


    // -----------------------------------------------------
    // 4. HTML ELEMENTS
    // -----------------------------------------------------

    const elements = {};

    function getElements() {
        const ids = [
            "scamCheckerForm",
            "messageInput",
            "checkMessageButton",
            "clearMessageButton",
            "scamResult",
            "riskIndicator",
            "riskIcon",
            "riskLevel",
            "riskDescription",
            "warningList",
            "safetyAdvice",
            "scamMessage"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });
    }


    // -----------------------------------------------------
    // 5. GET CURRENT LANGUAGE
    // -----------------------------------------------------

    function getLanguage() {
        const language =
            window.DigiSaathi?.language ||
            localStorage.getItem("digisaathi_language") ||
            "en";

        return translations[language] ? language : "en";
    }


    // -----------------------------------------------------
    // 6. DISPLAY MESSAGE
    // -----------------------------------------------------

    function showMessage(message, type = "info") {
        const box = elements.scamMessage;

        if (!box) return;

        box.textContent = message;
        box.hidden = false;
        box.className = "app-message";
        box.dataset.type = type;
    }

    function clearMessage() {
        const box = elements.scamMessage;

        if (!box) return;

        box.textContent = "";
        box.hidden = true;
    }


    // -----------------------------------------------------
    // 7. CHECK WHETHER KEYWORD EXISTS
    // -----------------------------------------------------

    function containsKeyword(message, keyword) {
        const escaped = keyword.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const pattern = new RegExp(
            "(^|[^\\p{L}\\p{N}])" +
            escaped +
            "($|[^\\p{L}\\p{N}])",
            "iu"
        );

        return pattern.test(message);
    }


    // -----------------------------------------------------
    // 8. FIND WARNING SIGNS
    // -----------------------------------------------------

    function findWarnings(message, language = getLanguage()) {
        const result = {
            reasons: [],
            score: 0
        };

        const t = translations[language] || translations.en;

        if (
            suspiciousLinkPatterns.some(pattern =>
                pattern.test(message)
            )
        ) {
            result.reasons.push(t.unknownLink);
            result.score += 2;
        }

        if (
            keywordGroups.secret.some(keyword =>
                containsKeyword(message, keyword)
            )
        ) {
            result.reasons.push(t.secret);
            result.score += 3;
        }

        if (
            keywordGroups.money.some(keyword =>
                containsKeyword(message, keyword)
            )
        ) {
            result.reasons.push(t.money);
            result.score += 2;
        }

        if (
            keywordGroups.urgent.some(keyword =>
                containsKeyword(message, keyword)
            )
        ) {
            result.reasons.push(t.urgent);
            result.score += 2;
        }

        if (
            keywordGroups.account.some(keyword =>
                containsKeyword(message, keyword)
            )
        ) {
            result.reasons.push(t.account);
            result.score += 2;
        }

        return result;
    }


    // -----------------------------------------------------
    // 9. DISPLAY ANALYSIS RESULTS
    // -----------------------------------------------------

    function displayResults(result, language) {
        const t = translations[language] || translations.en;

        const resultBox = elements.scamResult;
        const indicator = elements.riskIndicator;

        resultBox.hidden = false;

        indicator.classList.remove(
            "risk-high",
            "risk-medium",
            "risk-low"
        );

        let level;
        let description;
        let icon;
        let cssClass;

        if (result.score >= 5) {
            level = t.high;
            description = t.highDescription;
            icon = "⚠️";
            cssClass = "risk-high";

        } else if (result.score >= 2) {
            level = t.medium;
            description = t.mediumDescription;
            icon = "!";
            cssClass = "risk-medium";

        } else {
            level = t.low;
            description = t.lowDescription;
            icon = "✓";
            cssClass = "risk-low";
        }

        indicator.classList.add(cssClass);

        elements.riskIcon.textContent = icon;
        elements.riskLevel.textContent = level;
        elements.riskDescription.textContent = description;


        // Display warning signs
        const warningList = elements.warningList;

        warningList.replaceChildren();

        if (result.reasons.length > 0) {
            result.reasons.forEach(reason => {
                const item = document.createElement("li");

                item.textContent = reason;

                warningList.appendChild(item);
            });

        } else {
            const item = document.createElement("li");

            item.textContent = t.noRisk;

            warningList.appendChild(item);
        }


        // Display safety advice
        const advice = elements.safetyAdvice;

        advice.replaceChildren();

        const adviceMessages = result.reasons.length > 0
            ? t.safeAdvice
            : t.safeAdvice.slice(0, 3);

        adviceMessages.forEach(message => {
            const item = document.createElement("li");

            item.textContent = message;

            advice.appendChild(item);
        });


        // Privacy reminder
        const privacyItem = document.createElement("li");

        privacyItem.textContent = t.privacy;

        advice.appendChild(privacyItem);


        // Scroll to result
        resultBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }


    // -----------------------------------------------------
    // 10. CHECK MESSAGE
    // -----------------------------------------------------

    function checkMessage(event) {
        event.preventDefault();

        clearMessage();

        const message = elements.messageInput.value.trim();
        const language = getLanguage();
        const t = translations[language];

        if (!message) {
            showMessage(t.empty, "error");
            return;
        }

        if (message.length > 2000) {
            showMessage(t.tooLong, "error");
            return;
        }

        const result = findWarnings(message, language);

        displayResults(result, language);
    }


    // -----------------------------------------------------
    // 11. CLEAR CHECKER
    // -----------------------------------------------------

    function clearChecker() {
        const language = getLanguage();

        elements.messageInput.value = "";
        elements.scamResult.hidden = true;

        elements.warningList.replaceChildren();
        elements.safetyAdvice.replaceChildren();

        clearMessage();

        showMessage(translations[language].clear, "success");

        elements.messageInput.focus();
    }


    // -----------------------------------------------------
    // 12. SAMPLE MESSAGE BUTTONS
    // -----------------------------------------------------

    function setupSampleMessages() {
        const buttons = document.querySelectorAll(
            ".sample-message"
        );

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const sample = button.dataset.sample || "";

                elements.messageInput.value = sample;

                elements.messageInput.focus();

                elements.scamResult.hidden = true;

                clearMessage();
            });
        });
    }


    // -----------------------------------------------------
    // 13. LANGUAGE CHANGE EVENT
    // -----------------------------------------------------

    function setupLanguageChange() {
        document.addEventListener(
            "digisaathi:languageChanged",
            () => {
                const message = elements.messageInput.value.trim();

                clearMessage();

                // Re-display existing analysis in the new language
                if (message && !elements.scamResult.hidden) {
                    const language = getLanguage();

                    const result = findWarnings(
                        message,
                        language
                    );

                    displayResults(result, language);
                }
            }
        );
    }


    // -----------------------------------------------------
    // 14. INITIALIZE SCAM CHECKER
    // -----------------------------------------------------

    function initializeScamChecker() {
        getElements();

        const missing = Object.entries(elements)
            .filter(([, element]) => !element)
            .map(([id]) => id);

        if (missing.length > 0) {
            console.error(
                "Scam checker HTML is missing:",
                missing
            );

            return;
        }

        elements.scamResult.hidden = true;
        elements.scamMessage.hidden = true;

        // Submit form
        elements.scamCheckerForm.addEventListener(
            "submit",
            checkMessage
        );

        // Clear button
        elements.clearMessageButton.addEventListener(
            "click",
            clearChecker
        );

        // Sample messages
        setupSampleMessages();

        // Listen for language changes
        setupLanguageChange();

        console.log("DigiSaathi Scam Checker initialized.");
    }


    // -----------------------------------------------------
    // 15. START APPLICATION
    // -----------------------------------------------------

    document.addEventListener(
        "DOMContentLoaded",
        initializeScamChecker
    );


    // Public function
    window.DigiSaathiScamChecker = {
        checkMessage: findWarnings
    };

})();
