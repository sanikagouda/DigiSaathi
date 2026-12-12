
(() => {
    "use strict";

    // =========================================
    // DIGISAATHI - WHATSAPP SAFETY LAB
    // Offline fictional simulation only.
    // No real messages or OTPs are collected.
    // =========================================

    const LANGUAGE_KEY = "digisaathi_language";

    let currentLanguage = "en";
    let selectedResponse = null;

    const elements = {};

    // =========================================
    // TRANSLATIONS
    // =========================================

    const translations = {
        en: {
            title: "WhatsApp Safety Practice Lab",
            intro1: "Learn how to identify suspicious WhatsApp messages and protect your personal information.",
            intro2: "Read the fictional conversation and choose the safest response.",

            safetyTitle: "Practice Environment Only",
            safety1: "This is a fictional WhatsApp-style demonstration. It is not connected to WhatsApp or any real contact.",
            safety2: "No real messages are sent, no OTP is requested and no personal information is collected.",

            identify: "Identify the Suspicious Message",
            unknown: "Unknown Contact",
            fictional: "Fictional practice contact",
            today: "TODAY",
            message1: "Congratulations! You have won a special lottery prize of ₹50,000.",
            message2: "Your reward will expire soon. Complete verification immediately to claim your prize.",
            message3: "Please share your OTP to complete the verification process.",
            warning: "⚠️ This is a fictional suspicious message used for learning.",
            chatFooter: "🔒 Practice simulation — messaging disabled",

            question: "What Would You Do?",
            questionDescription: "Select one of the following actions to understand its safety implications.",

            sendOtp: "Send OTP",
            sendDescription: "Unsafe choice — learn why",
            askIdentity: "Ask Who This Is",
            askDescription: "Learn how to verify an unknown contact",
            block: "Block and Report Spam",
            blockDescription: "Learn about the safer response",

            feedbackHeading: "Learning Feedback",
            restart: "Restart Practice",

            rulesTitle: "Five Important WhatsApp Safety Rules",
            rulesHeadings: [
                "1. Never Share OTPs",
                "2. Verify Unknown Contacts",
                "3. Avoid Suspicious Links",
                "4. Do Not Forward Fake News",
                "5. Block and Report Spam"
            ],
            rulesDescriptions: [
                "An OTP is private. Never share it with unknown people, callers or message senders.",
                "Be careful with unexpected messages. Verify someone's identity using a trusted contact method.",
                "Do not open unfamiliar links that promise prizes, money or urgent rewards.",
                "Check information using reliable sources before forwarding messages.",
                "Use the messaging application's official blocking and reporting options for suspicious contacts."
            ],

            helpTitle: "Need Help?",
            help1: "For suspected financial cybercrime in India, call the cyber financial fraud helpline:",
            help2: "You can also visit:",
            portal: "National Cyber Crime Reporting Portal",

            continueTitle: "Continue Learning with DigiSaathi",
            backLessons: "Back to Lessons",
            scamChecker: "Try Scam Checker",

            footer1: "Learn Digital Skills. Stay Safe. Stay Connected.",
            footer2: "© 2026 DigiSaathi Digital Literacy Academy.",

            you: "You",
            time: "Just now",

            sendTitle: "Unsafe Choice!",
            sendText: "Never share an OTP with anyone. An OTP is a private security code. A genuine service will not ask you to share it through a chat message.",
            sendTips: [
                "Never share an OTP.",
                "Do not trust unexpected prize messages.",
                "Stop communicating with suspicious contacts."
            ],

            askTitle: "Be Careful!",
            askText: "Asking who the sender is may help, but scammers can pretend to be someone you know. Do not share private information or click links. Verify independently.",
            askTips: [
                "Do not reveal personal information.",
                "Verify the sender using a known contact method.",
                "Do not trust promises of unexpected prizes."
            ],

            blockTitle: "Good Decision!",
            blockText: "Blocking and reporting a suspicious contact is a safer choice. You should not share an OTP or follow suspicious instructions.",
            blockTips: [
                "Do not reply to suspicious messages.",
                "Block and report suspicious contacts.",
                "Tell a trusted person if you need help."
            ],

            completed: "Simulation completed!",
            privacy: "This is a fictional practice conversation. No real message was sent and no OTP was collected.",
            restartMessage: "The practice conversation has restarted."
        },

        kn: {
            title: "WhatsApp ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ ಪ್ರಯೋಗಾಲಯ",
            intro1: "ಅನುಮಾನಾಸ್ಪದ WhatsApp ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸುವುದು ಮತ್ತು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸುವುದನ್ನು ಕಲಿಯಿರಿ.",
            intro2: "ಕಾಲ್ಪನಿಕ ಸಂಭಾಷಣೆಯನ್ನು ಓದಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            safetyTitle: "ಅಭ್ಯಾಸದ ಪರಿಸರ ಮಾತ್ರ",
            safety1: "ಇದು ಕಾಲ್ಪನಿಕ WhatsApp ಮಾದರಿಯ ಪ್ರದರ್ಶನವಾಗಿದೆ. ಇದು WhatsApp ಅಥವಾ ಯಾವುದೇ ನೈಜ ಸಂಪರ್ಕಕ್ಕೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.",
            safety2: "ನೈಜ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ, OTP ಕೇಳಲಾಗುವುದಿಲ್ಲ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.",

            identify: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಗುರುತಿಸಿ",
            unknown: "ಅಪರಿಚಿತ ಸಂಪರ್ಕ",
            fictional: "ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸ ಸಂಪರ್ಕ",
            today: "ಇಂದು",
            message1: "ಅಭಿನಂದನೆಗಳು! ನೀವು ₹50,000 ವಿಶೇಷ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಗೆದ್ದಿದ್ದೀರಿ.",
            message2: "ನಿಮ್ಮ ಬಹುಮಾನ ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯವಾಗುತ್ತದೆ. ಬಹುಮಾನ ಪಡೆಯಲು ತಕ್ಷಣ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.",
            message3: "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳಿ.",
            warning: "⚠️ ಇದು ಕಲಿಕೆಗಾಗಿ ಬಳಸುವ ಕಾಲ್ಪನಿಕ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವಾಗಿದೆ.",
            chatFooter: "🔒 ಅಭ್ಯಾಸ ಸಿಮ್ಯುಲೇಶನ್ — ಸಂದೇಶ ಕಳುಹಿಸುವಿಕೆ ನಿಷ್ಕ್ರಿಯವಾಗಿದೆ",

            question: "ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?",
            questionDescription: "ಅವುಗಳ ಸುರಕ್ಷತೆಯನ್ನು ತಿಳಿದುಕೊಳ್ಳಲು ಕೆಳಗಿನ ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ.",

            sendOtp: "OTP ಕಳುಹಿಸಿ",
            sendDescription: "ಅಸುರಕ್ಷಿತ ಆಯ್ಕೆ — ಏಕೆ ಎಂದು ತಿಳಿಯಿರಿ",
            askIdentity: "ಇವರು ಯಾರು ಎಂದು ಕೇಳಿ",
            askDescription: "ಅಪರಿಚಿತ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸುವುದನ್ನು ಕಲಿಯಿರಿ",
            block: "ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ವರದಿ ಮಾಡಿ",
            blockDescription: "ಸುರಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",

            feedbackHeading: "ಕಲಿಕೆಯ ಪ್ರತಿಕ್ರಿಯೆ",
            restart: "ಅಭ್ಯಾಸವನ್ನು ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",

            rulesTitle: "ಐದು ಪ್ರಮುಖ WhatsApp ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
            rulesHeadings: [
                "1. OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ",
                "2. ಅಪರಿಚಿತ ಸಂಪರ್ಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
                "3. ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ",
                "4. ನಕಲಿ ಸುದ್ದಿಗಳನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ",
                "5. ಸ್ಪ್ಯಾಮ್ ಅನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ವರದಿ ಮಾಡಿ"
            ],
            rulesDescriptions: [
                "OTP ಖಾಸಗಿಯಾಗಿದೆ. ಅದನ್ನು ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಗಳು, ಕರೆ ಮಾಡುವವರು ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸುವವರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ಪರಿಚಿತ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕದ ಮೂಲಕ ವ್ಯಕ್ತಿಯ ಗುರುತನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಬಹುಮಾನ, ಹಣ ಅಥವಾ ತುರ್ತು ಬಹುಮಾನಗಳನ್ನು ನೀಡುವುದಾಗಿ ಹೇಳುವ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
                "ಸಂದೇಶಗಳನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡುವ ಮೊದಲು ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲಗಳಿಂದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಅನುಮಾನಾಸ್ಪದ ಸಂಪರ್ಕಗಳಿಗಾಗಿ ಸಂದೇಶ ಅಪ್ಲಿಕೇಶನ್‌ನ ಅಧಿಕೃತ ಬ್ಲಾಕ್ ಮತ್ತು ವರದಿ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ."
            ],

            helpTitle: "ಸಹಾಯ ಬೇಕೇ?",
            help1: "ಭಾರತದಲ್ಲಿ ಹಣಕಾಸು ಸೈಬರ್ ಅಪರಾಧದ ಅನುಮಾನವಿದ್ದರೆ ಸೈಬರ್ ಹಣಕಾಸು ವಂಚನೆ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ:",
            help2: "ನೀವು ಈ ವೆಬ್‌ಸೈಟ್‌ಗೂ ಭೇಟಿ ನೀಡಬಹುದು:",
            portal: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",

            continueTitle: "DigiSaathi ಜೊತೆ ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",
            backLessons: "ಪಾಠಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
            scamChecker: "ಮೋಸ ಪರಿಶೀಲಕವನ್ನು ಪ್ರಯತ್ನಿಸಿ",

            footer1: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            footer2: "© 2026 DigiSaathi ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ.",

            you: "ನೀವು",
            time: "ಈಗಷ್ಟೇ",

            sendTitle: "ಅಸುರಕ್ಷಿತ ಆಯ್ಕೆ!",
            sendText: "ನಿಮ್ಮ OTP ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. OTP ಖಾಸಗಿ ಭದ್ರತಾ ಕೋಡ್ ಆಗಿದೆ. ನಿಜವಾದ ಸೇವೆಯು ಚಾಟ್ ಸಂದೇಶದ ಮೂಲಕ OTP ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳುವುದಿಲ್ಲ.",
            sendTips: [
                "OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನ ಸಂದೇಶಗಳನ್ನು ನಂಬಬೇಡಿ.",
                "ಅನುಮಾನಾಸ್ಪದ ಸಂಪರ್ಕಗಳೊಂದಿಗೆ ಸಂವಹನ ನಿಲ್ಲಿಸಿ."
            ],

            askTitle: "ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ!",
            askText: "ಕಳುಹಿಸಿದವರು ಯಾರು ಎಂದು ಕೇಳುವುದು ಸಹಾಯ ಮಾಡಬಹುದು. ಆದರೆ ವಂಚಕರು ನಿಮಗೆ ಪರಿಚಿತರಂತೆ ನಟಿಸಬಹುದು. ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ ಅಥವಾ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ. ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
            askTips: [
                "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಬಹಿರಂಗಪಡಿಸಬೇಡಿ.",
                "ಪರಿಚಿತ ಸಂಪರ್ಕದ ಮೂಲಕ ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನಗಳ ಭರವಸೆಯನ್ನು ನಂಬಬೇಡಿ."
            ],

            blockTitle: "ಉತ್ತಮ ನಿರ್ಧಾರ!",
            blockText: "ಅನುಮಾನಾಸ್ಪದ ಸಂಪರ್ಕವನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ವರದಿ ಮಾಡುವುದು ಸುರಕ್ಷಿತ ಆಯ್ಕೆಯಾಗಿದೆ. OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಬೇಡಿ.",
            blockTips: [
                "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳಿಗೆ ಉತ್ತರಿಸಬೇಡಿ.",
                "ಅನುಮಾನಾಸ್ಪದ ಸಂಪರ್ಕಗಳನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ವರದಿ ಮಾಡಿ.",
                "ಸಹಾಯ ಬೇಕಾದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಗೆ ತಿಳಿಸಿ."
            ],

            completed: "ಅಭ್ಯಾಸ ಪೂರ್ಣಗೊಂಡಿದೆ!",
            privacy: "ಇದು ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸ ಸಂಭಾಷಣೆಯಾಗಿದೆ. ಯಾವುದೇ ನೈಜ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿಲ್ಲ ಮತ್ತು OTP ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ.",
            restartMessage: "ಅಭ್ಯಾಸ ಸಂಭಾಷಣೆಯನ್ನು ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ."
        },

        hi: {
            title: "WhatsApp सुरक्षा अभ्यास प्रयोगशाला",
            intro1: "संदिग्ध WhatsApp संदेशों की पहचान करना और अपनी व्यक्तिगत जानकारी की सुरक्षा करना सीखें।",
            intro2: "काल्पनिक बातचीत पढ़ें और सबसे सुरक्षित प्रतिक्रिया चुनें।",

            safetyTitle: "केवल अभ्यास का वातावरण",
            safety1: "यह WhatsApp जैसी एक काल्पनिक प्रस्तुति है। यह WhatsApp या किसी वास्तविक संपर्क से जुड़ी नहीं है।",
            safety2: "कोई वास्तविक संदेश नहीं भेजा जाता, कोई OTP नहीं माँगा जाता और कोई व्यक्तिगत जानकारी एकत्र नहीं की जाती।",

            identify: "संदिग्ध संदेश की पहचान करें",
            unknown: "अनजान संपर्क",
            fictional: "काल्पनिक अभ्यास संपर्क",
            today: "आज",
            message1: "बधाई हो! आपने ₹50,000 का विशेष लॉटरी पुरस्कार जीता है।",
            message2: "आपका पुरस्कार जल्द समाप्त हो जाएगा। पुरस्कार पाने के लिए तुरंत सत्यापन पूरा करें।",
            message3: "सत्यापन प्रक्रिया पूरी करने के लिए कृपया अपना OTP साझा करें।",
            warning: "⚠️ यह सीखने के लिए इस्तेमाल किया गया एक काल्पनिक संदिग्ध संदेश है।",
            chatFooter: "🔒 अभ्यास सिमुलेशन — संदेश भेजना बंद है",

            question: "आप क्या करेंगे?",
            questionDescription: "सुरक्षा के बारे में जानने के लिए नीचे दिए गए विकल्पों में से एक चुनें।",

            sendOtp: "OTP भेजें",
            sendDescription: "असुरक्षित विकल्प — जानें क्यों",
            askIdentity: "पूछें कि आप कौन हैं",
            askDescription: "अनजान संपर्क की पहचान जाँचना सीखें",
            block: "ब्लॉक करें और रिपोर्ट करें",
            blockDescription: "सुरक्षित प्रतिक्रिया के बारे में जानें",

            feedbackHeading: "सीखने की प्रतिक्रिया",
            restart: "अभ्यास फिर से शुरू करें",

            rulesTitle: "WhatsApp सुरक्षा के पाँच महत्वपूर्ण नियम",
            rulesHeadings: [
                "1. OTP कभी साझा न करें",
                "2. अनजान संपर्कों की पहचान जाँचें",
                "3. संदिग्ध लिंक से बचें",
                "4. फर्जी खबरें आगे न भेजें",
                "5. स्पैम को ब्लॉक और रिपोर्ट करें"
            ],
            rulesDescriptions: [
                "OTP निजी होता है। इसे अनजान लोगों, कॉल करने वालों या संदेश भेजने वालों के साथ साझा न करें।",
                "अचानक आए संदेशों से सावधान रहें। किसी विश्वसनीय संपर्क माध्यम से व्यक्ति की पहचान जाँचें।",
                "पुरस्कार, पैसे या तुरंत इनाम देने का वादा करने वाले अनजान लिंक न खोलें।",
                "संदेश आगे भेजने से पहले विश्वसनीय स्रोतों से जानकारी जाँचें।",
                "संदिग्ध संपर्कों के लिए मैसेजिंग ऐप के आधिकारिक ब्लॉक और रिपोर्ट विकल्पों का उपयोग करें।"
            ],

            helpTitle: "मदद चाहिए?",
            help1: "भारत में वित्तीय साइबर अपराध का संदेह होने पर साइबर वित्तीय धोखाधड़ी हेल्पलाइन पर कॉल करें:",
            help2: "आप इस वेबसाइट पर भी जा सकते हैं:",
            portal: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",

            continueTitle: "DigiSaathi के साथ सीखना जारी रखें",
            backLessons: "पाठों पर वापस जाएँ",
            scamChecker: "धोखाधड़ी जाँच का प्रयास करें",

            footer1: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            footer2: "© 2026 DigiSaathi डिजिटल साक्षरता अकादमी।",

            you: "आप",
            time: "अभी",

            sendTitle: "असुरक्षित विकल्प!",
            sendText: "अपना OTP किसी के साथ साझा न करें। OTP एक निजी सुरक्षा कोड है। कोई वास्तविक सेवा चैट संदेश के माध्यम से OTP साझा करने के लिए नहीं कहेगी।",
            sendTips: [
                "OTP कभी साझा न करें।",
                "अचानक आए पुरस्कार संदेशों पर भरोसा न करें।",
                "संदिग्ध संपर्कों से बातचीत बंद करें।"
            ],

            askTitle: "सावधान रहें!",
            askText: "भेजने वाले से उसकी पहचान पूछना मददगार हो सकता है, लेकिन धोखेबाज किसी परिचित व्यक्ति का रूप ले सकते हैं। निजी जानकारी साझा न करें और लिंक न खोलें। स्वतंत्र रूप से जाँच करें।",
            askTips: [
                "व्यक्तिगत जानकारी उजागर न करें।",
                "पहचाने हुए संपर्क माध्यम से भेजने वाले की पहचान जाँचें।",
                "अचानक मिलने वाले पुरस्कारों के वादों पर भरोसा न करें।"
            ],

            blockTitle: "अच्छा निर्णय!",
            blockText: "संदिग्ध संपर्क को ब्लॉक और रिपोर्ट करना अधिक सुरक्षित विकल्प है। OTP साझा न करें और संदिग्ध निर्देशों का पालन न करें।",
            blockTips: [
                "संदिग्ध संदेशों का जवाब न दें।",
                "संदिग्ध संपर्कों को ब्लॉक और रिपोर्ट करें।",
                "जरूरत पड़ने पर किसी भरोसेमंद व्यक्ति को बताएँ।"
            ],

            completed: "अभ्यास पूरा हुआ!",
            privacy: "यह एक काल्पनिक अभ्यास बातचीत है। कोई वास्तविक संदेश नहीं भेजा गया और कोई OTP एकत्र नहीं किया गया।",
            restartMessage: "अभ्यास बातचीत फिर से शुरू हो गई है।"
        }
    };

    // =========================================
    // ELEMENT REFERENCES
    // =========================================

    function getElements() {
        const ids = [
            "chatMessages",
            "sendOtpOption",
            "askIdentityOption",
            "blockReportOption",
            "whatsappFeedback",
            "feedbackTitle",
            "feedbackText",
            "feedbackTips",
            "resetWhatsAppLab"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });
    }

    // =========================================
    // LANGUAGE
    // =========================================

    function getLanguage() {
        const selector = document.getElementById("languageSelect");

        const language =
            selector?.value ||
            localStorage.getItem(LANGUAGE_KEY) ||
            window.DigiSaathi?.language ||
            "en";

        return translations[language] ? language : "en";
    }

    function tr(key) {
        return translations[currentLanguage][key];
    }

    function setText(selector, value, index = 0) {
        const nodes = document.querySelectorAll(selector);

        if (nodes[index]) {
            nodes[index].textContent = value;
        }
    }

    function setMultipleText(selector, values) {
        document.querySelectorAll(selector).forEach((node, index) => {
            if (values[index] !== undefined) {
                node.textContent = values[index];
            }
        });
    }

    // =========================================
    // TRANSLATE STATIC HTML
    // =========================================

    function translatePage() {
        currentLanguage = getLanguage();

        const t = translations[currentLanguage];

        document.documentElement.lang = currentLanguage;

        document.title = t.title + " - DigiSaathi";

        // Safety banner
        const banner = document.querySelector(".safety-banner");

        if (banner) {
            banner.replaceChildren();

            const strong = document.createElement("strong");
            strong.textContent = currentLanguage === "kn"
                ? "ಸಿಮ್ಯುಲೇಶನ್ ಪರಿಸರ:"
                : currentLanguage === "hi"
                    ? "सिमुलेशन वातावरण:"
                    : "SIMULATION ENVIRONMENT:";

            const warningText = currentLanguage === "kn"
                ? " ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ."
                : currentLanguage === "hi"
                    ? " कभी भी असली बैंक PIN, OTP या पासवर्ड दर्ज न करें।"
                    : " Never enter real Bank PINs, OTPs, or Passwords.";

            banner.append(strong, document.createTextNode(warningText));
        }

        // Navigation
        const navItems = currentLanguage === "kn"
            ? ["ಮುಖಪುಟ", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ಪಾಠಗಳು", "UPI ಸಿಮ್ಯುಲೇಟರ್", "ಮೋಸ ಪರಿಶೀಲಕ", "WhatsApp ಅಭ್ಯಾಸ", "ವೀಡಿಯೊಗಳು", "ಕುಟುಂಬ"]
            : currentLanguage === "hi"
                ? ["होम", "डैशबोर्ड", "पाठ", "UPI सिम्युलेटर", "धोखाधड़ी जाँच", "WhatsApp अभ्यास", "वीडियो", "परिवार"]
                : ["Home", "Dashboard", "Lessons", "UPI Simulator", "Scam Checker", "WhatsApp Lab", "Videos", "Family"];

        setMultipleText(".navigation a", navItems);

        // Accessibility toolbar
        const accessibility = currentLanguage === "kn"
            ? ["ಮರುಹೊಂದಿಸಿ", "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್", "🔊 ಓದಿ", "⏹ ನಿಲ್ಲಿಸಿ", "🎤 ಧ್ವನಿ ನ್ಯಾವಿಗೇಶನ್"]
            : currentLanguage === "hi"
                ? ["रीसेट करें", "हाई कॉन्ट्रास्ट", "🔊 पढ़कर सुनें", "⏹ रोकें", "🎤 वॉइस नेविगेशन"]
                : ["Reset", "High Contrast", "🔊 Read Aloud", "⏹ Stop", "🎤 Voice Navigation"];

        setText("#resetFont", accessibility[0]);
        setText("#contrastToggle", accessibility[1]);
        setText("#readAloud", accessibility[2]);
        setText("#stopReading", accessibility[3]);
        setText("#voiceNavigation", accessibility[4]);

        setText('label[for="languageSelect"]',
            currentLanguage === "kn" ? "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:"
                : currentLanguage === "hi" ? "भाषा चुनें:"
                    : "Select Language:"
        );

        // Introduction
        setText(".page-hero h1", t.title);
        setText(".page-hero p", t.intro1, 0);
        setText(".page-hero p", t.intro2, 1);

        // Practice notice
        const notice = document.querySelector(".safety-notice");

        if (notice) {
            setText(".safety-notice h2", t.safetyTitle, 0);
            setText(".safety-notice p", t.safety1, 0);
            setText(".safety-notice p", t.safety2, 1);
        }

        // Simulator heading
        setText(".whatsapp-section > .container > h2", t.identify);

        // Chat header
        setText(".contact-details h3", t.unknown);
        setText(".contact-details span", t.fictional);

        // Chat footer
        setText(".whatsapp-footer span", t.chatFooter);

        // Response question
        setText(".response-section h2", t.question);
        setText(".response-section > p", t.questionDescription);

        // Response buttons
        const sendButton = document.querySelector("#sendOtpOption");
        const askButton = document.querySelector("#askIdentityOption");
        const blockButton = document.querySelector("#blockReportOption");

        if (sendButton) {
            sendButton.querySelector("strong").textContent = t.sendOtp;
            sendButton.querySelector("small").textContent = t.sendDescription;
        }

        if (askButton) {
            askButton.querySelector("strong").textContent = t.askIdentity;
            askButton.querySelector("small").textContent = t.askDescription;
        }

        if (blockButton) {
            blockButton.querySelector("strong").textContent = t.block;
            blockButton.querySelector("small").textContent = t.blockDescription;
        }

        // Feedback
        setText("#feedbackTitle", t.feedbackHeading);
        setText("#resetWhatsAppLab", t.restart);

        // Safety tips
        setText(".safety-section h2", t.rulesTitle);
        setMultipleText(".learning-card h3", t.rulesHeadings);
        setMultipleText(".learning-card p", t.rulesDescriptions);

        // Help section
        const helpNotice = document.querySelectorAll(".safety-notice")[1];

        if (helpNotice) {
            setText(".safety-notice h2", t.helpTitle, 1);

            const paragraphs = helpNotice.querySelectorAll("p");

            if (paragraphs[0]) {
                paragraphs[0].firstChild.textContent = t.help1 + " ";
            }

            if (paragraphs[1]) {
                paragraphs[1].firstChild.textContent = t.help2 + " ";
            }

            const portal = helpNotice.querySelector(
                'a[href="https://cybercrime.gov.in/"]'
            );

            if (portal) portal.textContent = t.portal;
        }

        // Bottom navigation
        setText(".section-cta h2", t.continueTitle);
        setText(".section-cta a", t.backLessons, 0);
        setText(".section-cta a", t.scamChecker, 1);

        // Footer
        setText(".main-footer p", t.footer1, 0);
        setText(".main-footer p", t.footer2, 1);

        // Re-render simulation in selected language.
        renderConversation();

        // Preserve feedback after a language change.
        if (selectedResponse) {
            showFeedback(selectedResponse, false);
        }
    }

    // =========================================
    // CREATE CHAT MESSAGE
    // =========================================

    function createMessage(sender, message, isOutgoing = false) {
        const box = document.createElement("div");

        box.className = isOutgoing
            ? "chat-message outgoing"
            : "chat-message received";

        const text = document.createElement("p");
        text.textContent = message;

        const time = document.createElement("span");
        time.className = "message-time";
        time.textContent = new Date().toLocaleTimeString(
            currentLanguage === "kn" ? "kn-IN" :
            currentLanguage === "hi" ? "hi-IN" : "en-IN",
            { hour: "2-digit", minute: "2-digit" }
        );

        box.append(text, time);

        elements.chatMessages.appendChild(box);
    }

    // =========================================
    // RENDER ORIGINAL CONVERSATION
    // =========================================

    function renderConversation() {
        const t = translations[currentLanguage];

        elements.chatMessages.replaceChildren();

        const date = document.createElement("div");
        date.className = "chat-date";
        date.textContent = t.today;

        elements.chatMessages.appendChild(date);

        createMessage(t.unknown, t.message1);
        createMessage(t.unknown, t.message2);

        const suspicious = document.createElement("div");
        suspicious.className = "chat-message received suspicious-message";

        const message = document.createElement("p");
        message.textContent = t.message3;

        const time = document.createElement("span");
        time.className = "message-time";
        time.textContent = new Date().toLocaleTimeString(
            currentLanguage === "kn" ? "kn-IN" :
            currentLanguage === "hi" ? "hi-IN" : "en-IN",
            { hour: "2-digit", minute: "2-digit" }
        );

        suspicious.append(message, time);
        elements.chatMessages.appendChild(suspicious);

        const warning = document.createElement("div");
        warning.className = "chat-warning";
        warning.textContent = t.warning;

        elements.chatMessages.appendChild(warning);

        // Restore user's selected response if there is one.
        if (selectedResponse) {
            const responseText = {
                send: t.sendOtp,
                ask: t.askIdentity,
                block: t.block
            }[selectedResponse];

            createMessage(t.you, responseText, true);
        }
    }

    // =========================================
    // SHOW FEEDBACK
    // =========================================

    function showFeedback(type, scroll = true) {
        const t = translations[currentLanguage];

        const feedback = elements.whatsappFeedback;

        let title;
        let description;
        let tips;
        let result;

        if (type === "send") {
            title = t.sendTitle;
            description = t.sendText;
            tips = t.sendTips;
            result = "unsafe";
        } else if (type === "ask") {
            title = t.askTitle;
            description = t.askText;
            tips = t.askTips;
            result = "caution";
        } else {
            title = t.blockTitle;
            description = t.blockText;
            tips = t.blockTips;
            result = "safe";
        }

        feedback.dataset.result = result;

        elements.feedbackTitle.textContent = title;
        elements.feedbackText.textContent = description;

        elements.feedbackTips.replaceChildren();

        tips.forEach(tip => {
            const item = document.createElement("li");
            item.textContent = tip;
            elements.feedbackTips.appendChild(item);
        });

        // Keep explanatory paragraphs outside the UL.
        const privacy = document.createElement("p");
        privacy.textContent = t.privacy;

        const completed = document.createElement("p");
        completed.textContent = t.completed;

        feedback.append(privacy, completed);
        feedback.hidden = false;

        disableResponseButtons();

        if (scroll) {
            feedback.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }

    // =========================================
    // REMOVE OLD FEEDBACK PARAGRAPHS
    // =========================================

    function clearFeedbackExtras() {
        const feedback = elements.whatsappFeedback;

        feedback.querySelectorAll(":scope > p").forEach(paragraph => {
            paragraph.remove();
        });
    }

    // =========================================
    // HANDLE RESPONSE
    // =========================================

    function handleResponse(type) {
        if (selectedResponse) return;

        selectedResponse = type;

        const t = translations[currentLanguage];

        const responseText = {
            send: t.sendOtp,
            ask: t.askIdentity,
            block: t.block
        }[type];

        createMessage(t.you, responseText, true);

        showFeedback(type);
    }

    // =========================================
    // BUTTON STATES
    // =========================================

    function disableResponseButtons() {
        elements.sendOtpOption.disabled = true;
        elements.askIdentityOption.disabled = true;
        elements.blockReportOption.disabled = true;
    }

    function enableResponseButtons() {
        elements.sendOtpOption.disabled = false;
        elements.askIdentityOption.disabled = false;
        elements.blockReportOption.disabled = false;
    }

    // =========================================
    // RESTART SIMULATION
    // =========================================

    function restartSimulation(showNotice = true) {
        selectedResponse = null;

        clearFeedbackExtras();

        elements.whatsappFeedback.hidden = true;

        elements.feedbackTips.replaceChildren();

        elements.feedbackTitle.textContent =
            translations[currentLanguage].feedbackHeading;

        elements.feedbackText.textContent = "";

        enableResponseButtons();

        renderConversation();

        if (showNotice && window.DigiSaathi?.showMessage) {
            window.DigiSaathi.showMessage(
                translations[currentLanguage].restartMessage,
                "success"
            );
        }
    }

    // =========================================
    // LANGUAGE CHANGE
    // =========================================

    function handleLanguageChange() {
        const newLanguage = getLanguage();

        if (newLanguage === currentLanguage) return;

        currentLanguage = newLanguage;

        translatePage();
    }

    // =========================================
    // EVENT LISTENERS
    // =========================================

    function setupEventListeners() {
        elements.sendOtpOption.addEventListener("click", () => {
            handleResponse("send");
        });

        elements.askIdentityOption.addEventListener("click", () => {
            handleResponse("ask");
        });

        elements.blockReportOption.addEventListener("click", () => {
            handleResponse("block");
        });

        elements.resetWhatsAppLab.addEventListener("click", () => {
            restartSimulation(true);
        });

        const selector = document.getElementById("languageSelect");

        if (selector) {
            selector.value = currentLanguage;

            selector.addEventListener("change", () => {
                localStorage.setItem(LANGUAGE_KEY, selector.value);
                handleLanguageChange();
            });
        }

        window.addEventListener("storage", event => {
            if (event.key === LANGUAGE_KEY) {
                handleLanguageChange();

                if (selector) {
                    selector.value = currentLanguage;
                }
            }
        });

        window.addEventListener("languageChanged", handleLanguageChange);

        document.addEventListener(
            "digisaathi:languageChanged",
            handleLanguageChange
        );
    }

    // =========================================
    // INITIALIZE
    // =========================================

    function initializeWhatsAppLab() {
        getElements();

        const missing = Object.entries(elements)
            .filter(([, element]) => !element)
            .map(([id]) => id);

        if (missing.length > 0) {
            console.error(
                "WhatsApp lab is missing HTML elements:",
                missing
            );
            return;
        }

        elements.whatsappFeedback.hidden = true;

        currentLanguage = getLanguage();

        translatePage();

        setupEventListeners();
    }

    document.addEventListener(
        "DOMContentLoaded",
        initializeWhatsAppLab
    );

    window.DigiSaathiWhatsAppLab = {
        restart: restartSimulation,
        translate: translatePage
    };

})();
