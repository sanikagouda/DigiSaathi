
(() => {
    "use strict";

    // -----------------------------------------
    // DIGISAATHI EDUCATIONAL CHATBOT
    // Rule-based chatbot - no external API
    // -----------------------------------------

    const responses = {
        en: {
            welcome:
                "Hello! Welcome to DigiSaathi. I can help you learn about UPI safety, OTP protection, QR codes, online scams, passwords and cybercrime reporting. What would you like to learn?",

            upi: {
                title: "UPI PIN Safety",
                answer:
                    "Your UPI PIN is a confidential security code used to authorize certain payments. Never share it with anyone. You do not need to enter your UPI PIN just to receive money. Always check the recipient's name and payment amount before confirming a transaction."
            },

            otp: {
                title: "OTP Safety",
                answer:
                    "OTP means One-Time Password. It is used to verify certain activities. Never share an OTP with callers, unknown contacts or people claiming to be bank employees. Do not enter an OTP on an unexpected link."
            },

            qr: {
                title: "QR Code Safety",
                answer:
                    "A QR code can contain payment or website information. Before approving a payment, check the recipient's name and amount. Scanning a QR code does not automatically mean you are receiving money. Never enter your UPI PIN just to receive money."
            },

            scam: {
                title: "Online Scam Awareness",
                answer:
                    "Be careful with unexpected lottery messages, prize offers, urgent account warnings, unknown links and requests for OTPs or PINs. Stop and verify information using an official website or known phone number."
            },

            cybercrime: {
                title: "Reporting Cybercrime in India",
                answer:
                    "If you suspect financial cyber fraud in India, contact the national cybercrime helpline 1930 as soon as possible and use the official National Cyber Crime Reporting Portal at cybercrime.gov.in. For immediate emergencies, call 112. Never share your OTP or password with anyone claiming to help."
            },

            whatsapp: {
                title: "WhatsApp Safety",
                answer:
                    "Do not share verification codes with anyone. Be careful with unknown contacts, suspicious links and unexpected prize messages. Review your privacy settings and verify unusual requests through another trusted contact method."
            },

            password: {
                title: "Password Safety",
                answer:
                    "Use a long, unique password for each important account. Avoid names, birthdays and easily guessed words. Do not share passwords or store them in public places. Enable two-step verification when available."
            },

            help: {
                title: "How I Can Help",
                answer:
                    "You can ask me about UPI PIN safety, OTP protection, QR code safety, online scams, WhatsApp privacy, password security or reporting cybercrime in India."
            },

            fallback:
                "I am not sure about that question yet. Please ask about UPI safety, OTP, QR codes, online scams, WhatsApp, passwords or cybercrime reporting.",

            privacy:
                "Safety reminder: Never type your actual OTP, UPI PIN, bank password, account number or Aadhaar number into this chatbot."
        },

        kn: {
            welcome:
                "ನಮಸ್ಕಾರ! DigiSaathi ಗೆ ಸ್ವಾಗತ. UPI ಸುರಕ್ಷತೆ, OTP, QR ಕೋಡ್, ಆನ್‌ಲೈನ್ ವಂಚನೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ ಬಗ್ಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು. ಏನು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ?",

            upi: {
                title: "UPI PIN ಸುರಕ್ಷತೆ",
                answer:
                    "UPI PIN ಕೆಲವು ಪಾವತಿಗಳನ್ನು ದೃಢೀಕರಿಸಲು ಬಳಸುವ ರಹಸ್ಯ ಭದ್ರತಾ ಕೋಡ್ ಆಗಿದೆ. ಅದನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ನಮೂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಮೊತ್ತ ಪರಿಶೀಲಿಸಿ."
            },

            otp: {
                title: "OTP ಸುರಕ್ಷತೆ",
                answer:
                    "OTP ಎಂದರೆ One-Time Password. ಇದು ಕೆಲವು ಚಟುವಟಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ. ಬ್ಯಾಂಕ್ ಉದ್ಯೋಗಿ ಎಂದು ಹೇಳುವವರಿಗೂ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅನಿರೀಕ್ಷಿತ ಲಿಂಕ್‌ಗಳಲ್ಲಿ OTP ನಮೂದಿಸಬೇಡಿ."
            },

            qr: {
                title: "QR ಕೋಡ್ ಸುರಕ್ಷತೆ",
                answer:
                    "QR ಕೋಡ್‌ನಲ್ಲಿ ಪಾವತಿ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮಾಹಿತಿ ಇರಬಹುದು. ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಮೊತ್ತ ಪರಿಶೀಲಿಸಿ. QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ಹಣ ಸ್ವೀಕರಿಸುತ್ತೀರಿ ಎಂದರ್ಥವಲ್ಲ. ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ನಮೂದಿಸಬೇಡಿ."
            },

            scam: {
                title: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಅರಿವು",
                answer:
                    "ಅನಿರೀಕ್ಷಿತ ಲಾಟರಿ ಸಂದೇಶಗಳು, ಬಹುಮಾನಗಳು, ತುರ್ತು ಖಾತೆ ಎಚ್ಚರಿಕೆಗಳು, ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು ಮತ್ತು OTP ಅಥವಾ PIN ಕೇಳುವವರ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ಅಧಿಕೃತ ಮೂಲದಿಂದ ಪರಿಶೀಲಿಸಿ."
            },

            cybercrime: {
                title: "ಭಾರತದಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ",
                answer:
                    "ಭಾರತದಲ್ಲಿ ಹಣಕಾಸಿನ ಸೈಬರ್ ವಂಚನೆ ಅನುಮಾನಿಸಿದರೆ ತಕ್ಷಣ 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಬಳಸಿ. ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ 112 ಕರೆ ಮಾಡಿ. ಸಹಾಯ ಮಾಡುವುದಾಗಿ ಹೇಳುವವರಿಗೆ OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ನೀಡಬೇಡಿ."
            },

            whatsapp: {
                title: "WhatsApp ಸುರಕ್ಷತೆ",
                answer:
                    "ಯಾರೊಂದಿಗೂ ಪರಿಶೀಲನಾ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅಪರಿಚಿತ ಸಂಪರ್ಕಗಳು, ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನ ಸಂದೇಶಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
            },

            password: {
                title: "ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ",
                answer:
                    "ಪ್ರತಿ ಮುಖ್ಯ ಖಾತೆಗೆ ವಿಭಿನ್ನ ಮತ್ತು ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ. ಜನ್ಮದಿನ ಅಥವಾ ಸುಲಭವಾಗಿ ಊಹಿಸಬಹುದಾದ ಪದಗಳನ್ನು ಬಳಸಬೇಡಿ. ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
            },

            help: {
                title: "ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
                answer:
                    "UPI ಸುರಕ್ಷತೆ, OTP, QR ಕೋಡ್, ಆನ್‌ಲೈನ್ ವಂಚನೆ, WhatsApp ಗೌಪ್ಯತೆ, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಬಗ್ಗೆ ಕೇಳಬಹುದು."
            },

            fallback:
                "ಈ ಪ್ರಶ್ನೆಗೆ ಇನ್ನೂ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. UPI, OTP, QR ಕೋಡ್, ಆನ್‌ಲೈನ್ ವಂಚನೆ, WhatsApp ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಬಗ್ಗೆ ಕೇಳಿ.",

            privacy:
                "ಸುರಕ್ಷತಾ ಸೂಚನೆ: ನಿಜವಾದ OTP, UPI PIN, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್, ಖಾತೆ ಸಂಖ್ಯೆ ಅಥವಾ ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬೇಡಿ."
        },

        hi: {
            welcome:
                "नमस्ते! DigiSaathi में आपका स्वागत है। मैं UPI सुरक्षा, OTP, QR कोड, ऑनलाइन धोखाधड़ी और पासवर्ड सुरक्षा के बारे में मदद कर सकता हूँ। आप क्या सीखना चाहते हैं?",

            upi: {
                title: "UPI PIN सुरक्षा",
                answer:
                    "UPI PIN कुछ भुगतानों को अधिकृत करने वाला गोपनीय सुरक्षा कोड है। इसे किसी के साथ साझा न करें। पैसे प्राप्त करने के लिए UPI PIN डालने की जरूरत नहीं होती। भुगतान से पहले प्राप्तकर्ता का नाम और राशि जाँचें।"
            },

            otp: {
                title: "OTP सुरक्षा",
                answer:
                    "OTP का अर्थ One-Time Password है। इसका उपयोग कुछ गतिविधियों की पुष्टि के लिए होता है। बैंक कर्मचारी होने का दावा करने वाले व्यक्ति के साथ भी OTP साझा न करें। अनजान लिंक पर OTP दर्ज न करें।"
            },

            qr: {
                title: "QR कोड सुरक्षा",
                answer:
                    "QR कोड में भुगतान या वेबसाइट की जानकारी हो सकती है। भुगतान करने से पहले प्राप्तकर्ता का नाम और राशि जाँचें। QR कोड स्कैन करने का अर्थ यह नहीं है कि आपको पैसे मिल रहे हैं। पैसे प्राप्त करने के लिए UPI PIN न डालें।"
            },

            scam: {
                title: "ऑनलाइन धोखाधड़ी जागरूकता",
                answer:
                    "अचानक आए लॉटरी संदेशों, इनाम के प्रस्तावों, खाते बंद होने की चेतावनियों, अनजान लिंक और OTP या PIN माँगने वालों से सावधान रहें। आधिकारिक स्रोत से जानकारी जाँचें।"
            },

            cybercrime: {
                title: "भारत में साइबर अपराध की रिपोर्ट",
                answer:
                    "यदि आपको भारत में वित्तीय साइबर धोखाधड़ी का संदेह है, तो तुरंत 1930 हेल्पलाइन पर संपर्क करें और आधिकारिक पोर्टल cybercrime.gov.in का उपयोग करें। आपातकाल में 112 पर कॉल करें। मदद करने का दावा करने वाले व्यक्ति को OTP या पासवर्ड न दें।"
            },

            whatsapp: {
                title: "WhatsApp सुरक्षा",
                answer:
                    "अपना सत्यापन कोड किसी के साथ साझा न करें। अनजान संपर्कों, संदिग्ध लिंक और अचानक आए इनाम संदेशों से सावधान रहें। अपनी गोपनीयता सेटिंग्स जाँचें।"
            },

            password: {
                title: "पासवर्ड सुरक्षा",
                answer:
                    "हर महत्वपूर्ण खाते के लिए अलग और मजबूत पासवर्ड रखें। जन्मदिन और आसानी से अनुमान लगाए जाने वाले शब्दों का उपयोग न करें। पासवर्ड किसी के साथ साझा न करें।"
            },

            help: {
                title: "मैं कैसे मदद कर सकता हूँ?",
                answer:
                    "आप UPI सुरक्षा, OTP, QR कोड, ऑनलाइन धोखाधड़ी, WhatsApp गोपनीयता, पासवर्ड सुरक्षा या साइबर अपराध रिपोर्टिंग के बारे में पूछ सकते हैं।"
            },

            fallback:
                "मैं अभी इस प्रश्न का उत्तर नहीं दे पा रहा हूँ। UPI, OTP, QR कोड, ऑनलाइन धोखाधड़ी, WhatsApp या पासवर्ड के बारे में पूछें।",

            privacy:
                "सुरक्षा सूचना: अपना असली OTP, UPI PIN, बैंक पासवर्ड, खाता संख्या या आधार संख्या यहाँ दर्ज न करें।"
        }
    };

    // -----------------------------------------
    // ELEMENT REFERENCES
    // -----------------------------------------

    const elements = {};

    function getElements() {
        const ids = [
            "chatMessages",
            "chatForm",
            "chatInput",
            "sendMessageButton",
            "clearChatButton"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });
    }

    // -----------------------------------------
    // LANGUAGE
    // -----------------------------------------

    function getLanguage() {
        const language =
            window.DigiSaathi?.language ||
            localStorage.getItem("digisaathi_language") ||
            "en";

        return responses[language] ? language : "en";
    }

    // -----------------------------------------
    // CREATE MESSAGE ELEMENT
    // -----------------------------------------

    function addMessage(text, sender = "bot") {
        const message = document.createElement("div");

        message.className =
            sender === "user"
                ? "chat-message outgoing"
                : "chat-message incoming";

        const senderLabel = document.createElement("strong");

        senderLabel.textContent =
            sender === "user"
                ? "You"
                : "DigiSaathi Assistant";

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        message.append(senderLabel, paragraph);

        elements.chatMessages.appendChild(message);

        elements.chatMessages.scrollTop =
            elements.chatMessages.scrollHeight;

        return message;
    }

    // -----------------------------------------
    // SHOW PRIVACY REMINDER
    // -----------------------------------------

    function addPrivacyReminder(language) {
        const reminder = document.createElement("p");

        reminder.className = "chat-privacy-reminder";

        reminder.textContent = responses[language].privacy;

        elements.chatMessages.appendChild(reminder);
    }

    // -----------------------------------------
    // FIND CHATBOT RESPONSE
    // -----------------------------------------

    function findResponse(message, language) {
        const input = message.toLowerCase();
        const data = responses[language];

        const patterns = [
            {
                key: "cybercrime",
                words: [
                    "1930",
                    "112",
                    "cybercrime",
                    "report fraud",
                    "report scam",
                    "complaint",
                    "ಸೈಬರ್ ಅಪರಾಧ",
                    "ವಂಚನೆ ವರದಿ",
                    "ದೂರು",
                    "साइबर अपराध",
                    "धोखाधड़ी रिपोर्ट",
                    "शिकायत"
                ]
            },
            {
                key: "upi",
                words: [
                    "upi",
                    "pin",
                    "payment",
                    "ಪಿನ್",
                    "ಪಾವತಿ",
                    "यूपीआई",
                    "पिन",
                    "भुगतान"
                ]
            },
            {
                key: "otp",
                words: [
                    "otp",
                    "one time password",
                    "ಒಟಿಪಿ",
                    "पासवर्ड",
                    "ओटीपी"
                ]
            },
            {
                key: "qr",
                words: [
                    "qr",
                    "qr code",
                    "scan code",
                    "ಕ್ಯೂಆರ್",
                    "ಸ್ಕ್ಯಾನ್",
                    "क्यूआर",
                    "स्कैन"
                ]
            },
            {
                key: "whatsapp",
                words: [
                    "whatsapp",
                    "ವಾಟ್ಸಾಪ್",
                    "व्हाट्सएप"
                ]
            },
            {
                key: "password",
                words: [
                    "password",
                    "security",
                    "ಪಾಸ್‌ವರ್ಡ್",
                    "ಸುರಕ್ಷತೆ",
                    "पासवर्ड",
                    "सुरक्षा"
                ]
            },
            {
                key: "scam",
                words: [
                    "scam",
                    "fraud",
                    "lottery",
                    "prize",
                    "fake message",
                    "ವಂಚನೆ",
                    "ಲಾಟರಿ",
                    "ಬಹುಮಾನ",
                    "धोखाधड़ी",
                    "लॉटरी",
                    "इनाम"
                ]
            },
            {
                key: "help",
                words: [
                    "help",
                    "what can you do",
                    "ನೀವು ಏನು ಮಾಡಬಹುದು",
                    "ಸಹಾಯ",
                    "मदद",
                    "क्या कर सकते"
                ]
            }
        ];

        for (const pattern of patterns) {
            if (
                pattern.words.some(word =>
                    input.includes(word.toLowerCase())
                )
            ) {
                return data[pattern.key].answer;
            }
        }

        return data.fallback;
    }

    // -----------------------------------------
    // HANDLE USER MESSAGE
    // -----------------------------------------

    function handleUserMessage(message) {
        const language = getLanguage();

        if (!message.trim()) return;

        addMessage(message, "user");

        const answer = findResponse(message, language);

        addMessage(answer, "bot");

        addPrivacyReminder(language);
    }

    // -----------------------------------------
    // HANDLE FORM SUBMISSION
    // -----------------------------------------

    function handleSubmit(event) {
        event.preventDefault();

        const message = elements.chatInput.value.trim();

        if (!message) return;

        // Avoid collecting long or potentially sensitive text.
        if (message.length > 500) {
            window.DigiSaathi?.showMessage?.(
                "Please ask a short general digital safety question. Do not enter private information.",
                "error"
            );

            return;
        }

        elements.chatInput.value = "";

        handleUserMessage(message);
    }

    // -----------------------------------------
    // QUICK QUESTION BUTTONS
    // -----------------------------------------

    function setupQuickQuestions() {
        const buttons = document.querySelectorAll(
            "[data-question]"
        );

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const question = button.dataset.question || "";

                if (!question) return;

                handleUserMessage(question);
            });
        });
    }

    // -----------------------------------------
    // CLEAR CHAT
    // -----------------------------------------

    function clearChat() {
        const language = getLanguage();

        elements.chatMessages.replaceChildren();

        addMessage(
            responses[language].welcome,
            "bot"
        );

        addPrivacyReminder(language);

        elements.chatInput.value = "";
        elements.chatInput.focus();
    }

    // -----------------------------------------
    // LANGUAGE CHANGE
    // -----------------------------------------

    function handleLanguageChange() {
        clearChat();
    }

    // -----------------------------------------
    // INITIALIZE CHATBOT
    // -----------------------------------------

    function initializeChatbot() {
        getElements();

        const missing = Object.entries(elements)
            .filter(([, element]) => !element)
            .map(([id]) => id);

        if (missing.length > 0) {
            console.error(
                "Chatbot HTML is missing these elements:",
                missing
            );

            return;
        }

        elements.chatForm.addEventListener(
            "submit",
            handleSubmit
        );

        elements.clearChatButton.addEventListener(
            "click",
            clearChat
        );

        setupQuickQuestions();

        clearChat();

        document.addEventListener(
            "digisaathi:languageChanged",
            handleLanguageChange
        );
    }

    document.addEventListener(
        "DOMContentLoaded",
        initializeChatbot
    );

    // Public chatbot methods
    window.DigiSaathiChatbot = {
        clearChat,
        findResponse
    };

})();
