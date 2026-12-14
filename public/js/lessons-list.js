
(() => {
    "use strict";

    const TOTAL_LESSONS = 12;
    let accountCompletedLessons = [];

    const pageTranslations = {
        en: {
            safetyBanner: "SIMULATION ENVIRONMENT: Never enter real Bank PINs, OTPs, or Passwords.",
            home: "Home",
            dashboard: "Dashboard",
            lessons: "Lessons",
            videos: "Videos",
            family: "Family",
            certificate: "Certificate",
            login: "Login",
            highContrast: "High Contrast",
            readAloud: "🔊 Read Aloud",
            stopReading: "⏹ Stop",
            voiceNavigation: "🎤 Voice Navigation",
            selectLanguage: "Select Language:",
            pageTitle: "Learn Digital Skills Step by Step",
            pageIntro: "Welcome to DigiSaathi Learning Academy! Explore simple lessons about smartphones, UPI safety, online banking, cyber safety, WhatsApp and other useful digital services.",
            pageSubIntro: "Learn at your own pace. Complete lessons and quizzes to improve your digital knowledge.",
            journeyTitle: "Your Learning Journey",
            completedLabel: "Lessons Completed",
            totalLabel: "Total Lessons",
            overallLabel: "Overall Progress",
            allLessonsTitle: "All 12 Learning Lessons",
            lessonsDescription: "Select a lesson to read the explanation, understand important safety tips and complete the practice quiz.",
            startLesson: "Start Lesson",
            completed: "Completed",
            loading: "Loading lessons...",
            safetyTitle: "Remember These Digital Safety Rules",
            safetyRules: [
                "Never share your OTP with anyone.",
                "Never share your UPI PIN or banking password.",
                "Do not open suspicious links.",
                "Verify information before forwarding messages.",
                "Ask a trusted person for help if something seems suspicious."
            ],
            cybercrimeBefore: "If you suspect financial cybercrime in India, call",
            cybercrimeAfter: "or visit",
            cybercrimePortal: "the National Cyber Crime Reporting Portal",
            ctaTitle: "Keep Learning with DigiSaathi",
            ctaDescription: "Every lesson helps you become more confident and safer when using digital technology.",
            dashboardButton: "Go to Dashboard",
            videosButton: "Watch Video Tutorials",
            footerTagline: "Learn Digital Skills. Stay Safe. Stay Connected.",
            footerCopyright: "© 2026 DigiSaathi Digital Literacy Academy."
        },

        kn: {
            safetyBanner: "ಅಭ್ಯಾಸ ಪರಿಸರ: ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.",
            home: "ಮುಖಪುಟ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            lessons: "ಪಾಠಗಳು",
            videos: "ವೀಡಿಯೊಗಳು",
            family: "ಕುಟುಂಬ",
            certificate: "ಪ್ರಮಾಣಪತ್ರ",
            login: "ಲಾಗಿನ್",
            highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            readAloud: "🔊 ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
            stopReading: "⏹ ನಿಲ್ಲಿಸಿ",
            voiceNavigation: "🎤 ಧ್ವನಿ ಮೂಲಕ ನ್ಯಾವಿಗೇಶನ್",
            selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
            pageTitle: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಹಂತ ಹಂತವಾಗಿ ಕಲಿಯಿರಿ",
            pageIntro: "ಡಿಜಿಸಾಥಿ ಕಲಿಕಾ ಅಕಾಡೆಮಿಗೆ ಸ್ವಾಗತ! ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ಗಳು, UPI ಸುರಕ್ಷತೆ, ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್, ಸೈಬರ್ ಸುರಕ್ಷತೆ, ವಾಟ್ಸಾಪ್ ಮತ್ತು ಇತರ ಉಪಯುಕ್ತ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಬಗ್ಗೆ ಸರಳ ಪಾಠಗಳನ್ನು ಕಲಿಯಿರಿ.",
            pageSubIntro: "ನಿಮ್ಮ ಸ್ವಂತ ವೇಗದಲ್ಲಿ ಕಲಿಯಿರಿ. ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಲು ಪಾಠಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
            journeyTitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪಯಣ",
            completedLabel: "ಪೂರ್ಣಗೊಂಡ ಪಾಠಗಳು",
            totalLabel: "ಒಟ್ಟು ಪಾಠಗಳು",
            overallLabel: "ಒಟ್ಟು ಪ್ರಗತಿ",
            allLessonsTitle: "ಎಲ್ಲಾ 12 ಕಲಿಕಾ ಪಾಠಗಳು",
            lessonsDescription: "ವಿವರಣೆಯನ್ನು ಓದಲು, ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳನ್ನು ತಿಳಿಯಲು ಮತ್ತು ಅಭ್ಯಾಸ ರಸಪ್ರಶ್ನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಪಾಠವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            startLesson: "ಪಾಠ ಪ್ರಾರಂಭಿಸಿ",
            completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
            loading: "ಪಾಠಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            safetyTitle: "ಈ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ನೆನಪಿಡಿ",
            safetyRules: [
                "ನಿಮ್ಮ OTP ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ನಿಮ್ಮ UPI PIN ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
                "ಸಂದೇಶಗಳನ್ನು ಇತರರಿಗೆ ಕಳುಹಿಸುವ ಮೊದಲು ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಏನಾದರೂ ಅನುಮಾನಾಸ್ಪದವಾಗಿ ಕಂಡುಬಂದರೆ ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಯಿಂದ ಸಹಾಯ ಪಡೆಯಿರಿ."
            ],
            cybercrimeBefore: "ಭಾರತದಲ್ಲಿ ಆರ್ಥಿಕ ಸೈಬರ್ ಅಪರಾಧದ ಅನುಮಾನವಿದ್ದರೆ, ಈ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ",
            cybercrimeAfter: "ಅಥವಾ ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
            cybercrimePortal: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",
            ctaTitle: "ಡಿಜಿಸಾಥಿಯೊಂದಿಗೆ ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",
            ctaDescription: "ಪ್ರತಿಯೊಂದು ಪಾಠವೂ ಡಿಜಿಟಲ್ ತಂತ್ರಜ್ಞಾನವನ್ನು ಹೆಚ್ಚು ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            dashboardButton: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ",
            videosButton: "ವೀಡಿಯೊ ಪಾಠಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
            footerTagline: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            footerCopyright: "© 2026 ಡಿಜಿಸಾಥಿ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ."
        },

        hi: {
            safetyBanner: "अभ्यास वातावरण: कभी भी असली बैंक PIN, OTP या पासवर्ड दर्ज न करें।",
            home: "होम",
            dashboard: "डैशबोर्ड",
            lessons: "पाठ",
            videos: "वीडियो",
            family: "परिवार",
            certificate: "प्रमाणपत्र",
            login: "लॉगिन",
            highContrast: "हाई कॉन्ट्रास्ट",
            readAloud: "🔊 ज़ोर से पढ़ें",
            stopReading: "⏹ रोकें",
            voiceNavigation: "🎤 आवाज़ से नेविगेशन",
            selectLanguage: "भाषा चुनें:",
            pageTitle: "डिजिटल कौशल चरण-दर-चरण सीखें",
            pageIntro: "डिजीसाथी लर्निंग अकादमी में आपका स्वागत है! स्मार्टफोन, UPI सुरक्षा, ऑनलाइन बैंकिंग, साइबर सुरक्षा, व्हाट्सऐप और अन्य उपयोगी डिजिटल सेवाओं के बारे में आसान पाठ सीखें।",
            pageSubIntro: "अपनी गति से सीखें। अपना डिजिटल ज्ञान बढ़ाने के लिए पाठ और प्रश्नोत्तरी पूरी करें।",
            journeyTitle: "आपकी सीखने की यात्रा",
            completedLabel: "पूरे किए गए पाठ",
            totalLabel: "कुल पाठ",
            overallLabel: "कुल प्रगति",
            allLessonsTitle: "सभी 12 सीखने के पाठ",
            lessonsDescription: "व्याख्या पढ़ने, महत्वपूर्ण सुरक्षा सुझाव समझने और अभ्यास प्रश्नोत्तरी पूरी करने के लिए एक पाठ चुनें।",
            startLesson: "पाठ शुरू करें",
            completed: "पूरा हुआ",
            loading: "पाठ लोड हो रहे हैं...",
            safetyTitle: "इन डिजिटल सुरक्षा नियमों को याद रखें",
            safetyRules: [
                "अपना OTP किसी के साथ साझा न करें।",
                "अपना UPI PIN या बैंकिंग पासवर्ड साझा न करें।",
                "संदिग्ध लिंक न खोलें।",
                "संदेश आगे भेजने से पहले जानकारी की जाँच करें।",
                "कुछ संदिग्ध लगे तो किसी भरोसेमंद व्यक्ति से मदद लें।"
            ],
            cybercrimeBefore: "भारत में वित्तीय साइबर अपराध का संदेह होने पर इस नंबर पर कॉल करें",
            cybercrimeAfter: "या इस वेबसाइट पर जाएँ",
            cybercrimePortal: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",
            ctaTitle: "डिजीसाथी के साथ सीखना जारी रखें",
            ctaDescription: "हर पाठ आपको डिजिटल तकनीक का अधिक आत्मविश्वास और सुरक्षा के साथ उपयोग करने में मदद करता है।",
            dashboardButton: "डैशबोर्ड पर जाएँ",
            videosButton: "वीडियो ट्यूटोरियल देखें",
            footerTagline: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            footerCopyright: "© 2026 डिजीसाथी डिजिटल साक्षरता अकादमी।"
        }
    };

    const lessons = [
        {
            icon: "📱",
            title: {
                en: "Smartphone Basics",
                kn: "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲಭೂತಗಳು",
                hi: "स्मार्टफोन की मूल बातें"
            },
            description: {
                en: "Learn how to use a smartphone, understand its basic features, make calls and adjust settings.",
                kn: "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸುವುದು, ಅದರ ಮೂಲ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ತಿಳಿಯುವುದು, ಕರೆಗಳನ್ನು ಮಾಡುವುದು ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬದಲಾಯಿಸುವುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "स्मार्टफोन का उपयोग करना, इसकी बुनियादी सुविधाएँ समझना, कॉल करना और सेटिंग बदलना सीखें।"
            }
        },
        {
            icon: "💳",
            title: {
                en: "UPI Safety",
                kn: "UPI ಸುರಕ್ಷತೆ",
                hi: "UPI सुरक्षा"
            },
            description: {
                en: "Understand UPI payments, QR codes, payment requests and how to protect your UPI PIN.",
                kn: "UPI ಪಾವತಿಗಳು, QR ಕೋಡ್‌ಗಳು, ಪಾವತಿ ವಿನಂತಿಗಳು ಮತ್ತು ನಿಮ್ಮ UPI PIN ಅನ್ನು ಹೇಗೆ ಸುರಕ್ಷಿತವಾಗಿಡುವುದು ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",
                hi: "UPI भुगतान, QR कोड, भुगतान अनुरोध और अपने UPI PIN को सुरक्षित रखना सीखें।"
            }
        },
        {
            icon: "🚨",
            title: {
                en: "Scam Detection",
                kn: "ವಂಚನೆ ಪತ್ತೆಹಚ್ಚುವಿಕೆ",
                hi: "ऑनलाइन धोखाधड़ी की पहचान"
            },
            description: {
                en: "Identify common online scams, suspicious messages, fake offers and misleading phone calls.",
                kn: "ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳು, ನಕಲಿ ಆಫರ್‌ಗಳು ಮತ್ತು ಮೋಸದ ಕರೆಗಳನ್ನು ಗುರುತಿಸಿ.",
                hi: "आम ऑनलाइन धोखाधड़ी, संदिग्ध संदेश, नकली ऑफ़र और भ्रामक फोन कॉल पहचानें।"
            }
        },
        {
            icon: "🔗",
            title: {
                en: "Phishing Links and Fake SMS",
                kn: "ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ನಕಲಿ SMS",
                hi: "फ़िशिंग लिंक और नकली SMS"
            },
            description: {
                en: "Learn to recognize suspicious links, fake delivery messages and messages asking for confidential information.",
                kn: "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು, ನಕಲಿ ಡೆಲಿವರಿ ಸಂದೇಶಗಳು ಮತ್ತು ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವ ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ.",
                hi: "संदिग्ध लिंक, नकली डिलीवरी संदेश और गोपनीय जानकारी माँगने वाले संदेश पहचानें।"
            }
        },
        {
            icon: "📰",
            title: {
                en: "Fake WhatsApp News",
                kn: "ನಕಲಿ ವಾಟ್ಸಾಪ್ ಸುದ್ದಿಗಳು",
                hi: "व्हाट्सऐप की नकली खबरें"
            },
            description: {
                en: "Understand misinformation and learn how to verify messages before forwarding them to others.",
                kn: "ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಇತರರಿಗೆ ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸುವುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "गलत जानकारी समझें और संदेश दूसरों को भेजने से पहले उनकी जाँच करना सीखें।"
            }
        },
        {
            icon: "🔐",
            title: {
                en: "Passwords and Phone Security",
                kn: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಮತ್ತು ಫೋನ್ ಸುರಕ್ಷತೆ",
                hi: "पासवर्ड और फोन सुरक्षा"
            },
            description: {
                en: "Learn about strong passwords, screen locks, app permissions and safe phone usage.",
                kn: "ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, ಸ್ಕ್ರೀನ್ ಲಾಕ್‌ಗಳು, ಆ್ಯಪ್ ಅನುಮತಿಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಫೋನ್ ಬಳಕೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
                hi: "मजबूत पासवर्ड, स्क्रीन लॉक, ऐप अनुमतियाँ और फोन का सुरक्षित उपयोग सीखें।"
            }
        },
        {
            icon: "🏛️",
            title: {
                en: "Government Digital Services",
                kn: "ಸರ್ಕಾರಿ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು",
                hi: "सरकारी डिजिटल सेवाएँ"
            },
            description: {
                en: "Explore useful Indian digital government services such as DigiLocker and online public services.",
                kn: "ಡಿಜಿಲಾಕರ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಂತಹ ಉಪಯುಕ್ತ ಭಾರತೀಯ ಸರ್ಕಾರಿ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
                hi: "डिजिलॉकर और ऑनलाइन सार्वजनिक सेवाओं जैसी उपयोगी भारतीय सरकारी डिजिटल सेवाओं के बारे में जानें।"
            }
        },
        {
            icon: "🎙️",
            title: {
                en: "Digital Assistants and Voice Search",
                kn: "ಡಿಜಿಟಲ್ ಸಹಾಯಕರು ಮತ್ತು ಧ್ವನಿ ಹುಡುಕಾಟ",
                hi: "डिजिटल सहायक और वॉइस सर्च"
            },
            description: {
                en: "Learn how voice assistants and voice search can help you use digital devices more easily.",
                kn: "ಧ್ವನಿ ಸಹಾಯಕರು ಮತ್ತು ಧ್ವನಿ ಹುಡುಕಾಟವು ಡಿಜಿಟಲ್ ಸಾಧನಗಳನ್ನು ಸುಲಭವಾಗಿ ಬಳಸಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ ಎಂಬುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "जानें कि वॉइस असिस्टेंट और वॉइस सर्च डिजिटल उपकरणों का उपयोग आसान कैसे बनाते हैं।"
            }
        },
        {
            icon: "🏦",
            title: {
                en: "Online Banking and ATM Safety",
                kn: "ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ATM ಸುರಕ್ಷತೆ",
                hi: "ऑनलाइन बैंकिंग और ATM सुरक्षा"
            },
            description: {
                en: "Understand safe online banking, ATM precautions and how to recognize suspicious requests.",
                kn: "ಸುರಕ್ಷಿತ ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್, ATM ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ವಿನಂತಿಗಳನ್ನು ಗುರುತಿಸುವುದನ್ನು ತಿಳಿಯಿರಿ.",
                hi: "सुरक्षित ऑनलाइन बैंकिंग, ATM सावधानियाँ और संदिग्ध अनुरोधों को पहचानना सीखें।"
            }
        },
        {
            icon: "🩺",
            title: {
                en: "Online Doctor Consultation",
                kn: "ಆನ್‌ಲೈನ್ ವೈದ್ಯರ ಸಮಾಲೋಚನೆ",
                hi: "ऑनलाइन डॉक्टर से परामर्श"
            },
            description: {
                en: "Discover how online healthcare consultations work and how to use digital health services safely.",
                kn: "ಆನ್‌ಲೈನ್ ಆರೋಗ್ಯ ಸಮಾಲೋಚನೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸುವುದು ಹೇಗೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",
                hi: "जानें कि ऑनलाइन स्वास्थ्य परामर्श कैसे काम करता है और डिजिटल स्वास्थ्य सेवाओं का सुरक्षित उपयोग कैसे करें।"
            }
        },
        {
            icon: "💬",
            title: {
                en: "WhatsApp Privacy",
                kn: "ವಾಟ್ಸಾಪ್ ಗೌಪ್ಯತೆ",
                hi: "व्हाट्सऐप गोपनीयता"
            },
            description: {
                en: "Learn about privacy settings, blocking unknown contacts and staying safe while messaging.",
                kn: "ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು, ಅಪರಿಚಿತ ಸಂಪರ್ಕಗಳನ್ನು ನಿರ್ಬಂಧಿಸುವುದು ಮತ್ತು ಸಂದೇಶ ಕಳುಹಿಸುವಾಗ ಸುರಕ್ಷಿತವಾಗಿರುವುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "गोपनीयता सेटिंग, अनजान संपर्कों को ब्लॉक करना और संदेश भेजते समय सुरक्षित रहना सीखें।"
            }
        },
        {
            icon: "🛡️",
            title: {
                en: "Recap and Reporting Cybercrime",
                kn: "ಪುನರಾವರ್ತನೆ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧ ವರದಿ",
                hi: "दोहराव और साइबर अपराध की रिपोर्ट"
            },
            description: {
                en: "Review important safety lessons and learn how to report online financial cybercrime in India.",
                kn: "ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ಪಾಠಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ ಮತ್ತು ಭಾರತದಲ್ಲಿ ಆನ್‌ಲೈನ್ ಆರ್ಥಿಕ ಸೈಬರ್ ಅಪರಾಧವನ್ನು ವರದಿ ಮಾಡುವುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "महत्वपूर्ण सुरक्षा पाठ दोहराएँ और भारत में ऑनलाइन वित्तीय साइबर अपराध की रिपोर्ट करना सीखें।"
            }
        }
    ];

    function getLanguage() {
        const saved = localStorage.getItem("digisaathi_language");
        const appLanguage = window.DigiSaathi?.language;
        const selector = document.getElementById("languageSelect");

        const language = saved || appLanguage || selector?.value || "en";

        return pageTranslations[language] ? language : "en";
    }

    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    function getCompletedLessons() {
        return [...accountCompletedLessons];
    }
    async function loadAccountProgress() {
    try {
        const response = await window.DigiSaathi.apiRequest(
            "/api/dashboard"
        );

        const ids = response.progress?.completedLessonIds;

        accountCompletedLessons = Array.isArray(ids)
            ? [...new Set(ids.filter(
                id => Number.isInteger(id) && id >= 1 && id <= 12
            ))]
            : [];

    } catch (error) {
        console.error("Could not load account progress:", error);

        // Never show another account's local progress.
        accountCompletedLessons = [];
    }

    updateProgress(getLanguage());
    renderLessons(getLanguage());
}

    function updateProgress(language) {
        const completed = getCompletedLessons();
        const completedCount = completed.length;
        const percentage = Math.round(
            (completedCount / TOTAL_LESSONS) * 100
        );

        setText("lessonsCompleted", completedCount);
        setText("lessonProgressPercent", percentage + "%");

        const progressBar = document.getElementById("lessonsProgressBar");

        if (progressBar) {
            progressBar.style.width = percentage + "%";
            progressBar.setAttribute("aria-valuenow", percentage);
        }
    }

    function renderLessons(language) {
        const container = document.getElementById("lessonsContainer");

        if (!container) return;

        const t = pageTranslations[language];
        const completed = getCompletedLessons();

        container.innerHTML = "";

        lessons.forEach((lesson, index) => {
            const lessonId = index + 1;
            const isCompleted = completed.includes(lessonId);

            const card = document.createElement("article");
            card.className = "lesson-card";

            const icon = document.createElement("div");
            icon.className = "lesson-icon";
            icon.textContent = lesson.icon;

            const heading = document.createElement("h3");
            heading.textContent =
                lessonId + ". " + lesson.title[language];

            const description = document.createElement("p");
            description.textContent = lesson.description[language];

            const link = document.createElement("a");
            link.href = "/lesson.html?id=" + lessonId;
            link.className = "btn btn-primary";
            link.textContent = isCompleted
                ? t.completed
                : t.startLesson;

            if (isCompleted) {
                link.classList.add("lesson-completed");
            }

            card.append(icon, heading, description, link);
            container.appendChild(card);
        });
    }

    function translateSafetyRules(language) {
        const list = document.getElementById("safetyRules");
        const t = pageTranslations[language];

        if (!list) return;

        list.innerHTML = "";

        t.safetyRules.forEach(rule => {
            const item = document.createElement("li");
            item.textContent = rule;
            list.appendChild(item);
        });

        const paragraph = document.getElementById("cybercrimeText");

        if (paragraph) {
            paragraph.innerHTML = "";

            paragraph.append(
                document.createTextNode(t.cybercrimeBefore + " ")
            );

            const phone = document.createElement("a");
            phone.href = "tel:1930";
            phone.textContent = "1930";

            paragraph.append(phone);
            paragraph.append(
                document.createTextNode(" " + t.cybercrimeAfter + " ")
            );

            const portal = document.createElement("a");
            portal.href = "https://cybercrime.gov.in/";
            portal.target = "_blank";
            portal.rel = "noopener noreferrer";
            portal.textContent = t.cybercrimePortal;

            paragraph.append(portal);
            paragraph.append(document.createTextNode("."));
        }
    }

    function translatePage(language) {
        const selectedLanguage = pageTranslations[language]
            ? language
            : "en";

        const t = pageTranslations[selectedLanguage];

        document.documentElement.lang = selectedLanguage;

        const selector = document.getElementById("languageSelect");

        if (selector) {
            selector.value = selectedLanguage;
        }

        document.title = selectedLanguage === "kn"
            ? "ಕಲಿಕಾ ಪಾಠಗಳು - ಡಿಜಿಸಾಥಿ"
            : selectedLanguage === "hi"
                ? "सीखने के पाठ - डिजीसाथी"
                : "Learning Lessons - DigiSaathi";

        setText("safetyBanner", t.safetyBanner);

        // Navigation
        document.querySelectorAll("[data-nav]").forEach(link => {
            const key = link.dataset.nav;

            if (t[key]) {
                link.textContent = t[key];
            }
        });

        // Accessibility controls
        setText("contrastToggle", t.highContrast);
        setText("readAloud", t.readAloud);
        setText("stopReading", t.stopReading);
        setText("voiceNavigation", t.voiceNavigation);
        setText("languageLabel", t.selectLanguage);

        // Introduction
        setText("pageTitle", t.pageTitle);
        setText("pageIntro", t.pageIntro);
        setText("pageSubIntro", t.pageSubIntro);

        // Progress
        setText("journeyTitle", t.journeyTitle);
        setText("completedLabel", t.completedLabel);
        setText("totalLabel", t.totalLabel);
        setText("overallLabel", t.overallLabel);

        // Lessons
        setText("allLessonsTitle", t.allLessonsTitle);
        setText("lessonsDescription", t.lessonsDescription);

        // Safety
        setText("safetyTitle", t.safetyTitle);
        translateSafetyRules(selectedLanguage);

        // Bottom section
        setText("ctaTitle", t.ctaTitle);
        setText("ctaDescription", t.ctaDescription);
        setText("dashboardButton", t.dashboardButton);
        setText("videosButton", t.videosButton);

        // Footer
        setText("footerTagline", t.footerTagline);
        setText("footerCopyright", t.footerCopyright);

        // Dynamic content
        renderLessons(selectedLanguage);
        updateProgress(selectedLanguage);

        // Let other page features know that language changed
        document.dispatchEvent(
            new CustomEvent("digisaathi:lessonsPageTranslated", {
                detail: {
                    language: selectedLanguage
                }
            })
        );
    }

    
function initialize() {
    // Listen for language changes.
    document.addEventListener("digisaathi:languageChanged", event => {
        const language = event.detail?.language || getLanguage();
        translatePage(language);
    });

    // Refresh account-specific progress when returning to this page.
    window.addEventListener("focus", () => {
        loadAccountProgress();
    });

    translatePage(getLanguage());
    loadAccountProgress();
}

// Initialize the page only once.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, {
        once: true
    });
} else {
    initialize();
}

// Make lesson functions available to other DigiSaathi scripts.
window.DigiSaathiLessonsList = {
    translatePage,
    updateProgress,
    renderLessons,
    getCompletedLessons,
    lessons
};

})();
