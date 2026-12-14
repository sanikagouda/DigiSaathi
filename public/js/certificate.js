
(() => {
    "use strict";

    // =========================================
    // DIGISAATHI CERTIFICATE
    // English, Kannada and Hindi
    // =========================================

    const TOTAL_LESSONS = 12;

    const PROGRESS_KEYS = [
        "digisaathi_local_progress",
        "digisaathi_completed_lessons"
    ];

    const LANGUAGE_KEY = "digisaathi_language";

    const elements = {};

    let learnerName = "DigiSaathi Learner";
    let currentProgress = {};
    let completedCount = 0;
    let mastery = 0;
    let totalPoints = 0;

    // =========================================
    // TRANSLATIONS
    // =========================================

    const translations = {

        en: {
            pageTitle: "Digital Literacy Certificate - DigiSaathi",

            safetyTitle: "SIMULATION ENVIRONMENT:",
            safetyText: "Never enter real Bank PINs, OTPs, or Passwords.",

            navHome: "Home",
            navDashboard: "Dashboard",
            navLessons: "Lessons",
            navUPI: "UPI Simulator",
            navScam: "Scam Checker",
            navVideos: "Videos",
            navAssistant: "Help Assistant",
            navFamily: "Family",
            navCertificate: "Certificate",

            reset: "Reset",
            highContrast: "High Contrast",
            readAloud: "🔊 Read Aloud",
            stop: "⏹ Stop",
            voiceNavigation: "🎤 Voice Navigation",
            selectLanguage: "Select Language:",

            heroTitle: "Your Digital Learning Achievement",
            heroDescription:
                "Complete your lessons, improve your digital safety knowledge and celebrate your learning progress.",

            progressTitle: "Your Learning Progress",
            completedLessons: "Completed Lessons",
            masteryPercentage: "Mastery Percentage",
            totalPoints: "Total Points",

            academyName: "DIGITAL LITERACY ACADEMY",
            certificateTitle: "Certificate of Achievement",
            presentedTo: "This certificate is presented to",

            certificateDescription:
                "In recognition of learning and practising important digital literacy and online safety skills through the DigiSaathi educational platform.",

            lessonsCompleted: "Lessons Completed",
            masteryAchieved: "Mastery Achieved",
            dateOfIssue: "Date of Issue:",

            learningPlatform: "DigiSaathi Learning Platform",
            learningRecognition: "Digital Learning Recognition",
            learned: "LEARNED",
            digitalSafety: "DIGITAL SAFETY",

            certificateFooter:
                "Learn Digital Skills. Stay Safe. Stay Connected.",

            statusTitle: "Certificate Status",
            loadingStatus:
                "Your certificate information will appear here after your progress loads.",

            printCertificate: "🖨️ Print / Save as PDF",
            downloadCertificate: "Download Certificate",
            backDashboard: "Back to Dashboard",

            badgesTitle: "Your Achievement Badges",
            badgesDescription:
                "Earn badges by completing learning activities and quizzes.",

            badgeExplorerTitle: "Digital Explorer",
            badgeExplorerDescription:
                "Begin your digital learning journey.",

            badgeUPITitle: "Safe UPI Practitioner",
            badgeUPIDescription:
                "Learn important UPI safety practices.",

            badgeGuardianTitle: "Certified Cyber Guardian",
            badgeGuardianDescription:
                "Demonstrate digital safety knowledge.",

            reminderTitle: "Keep Improving Your Digital Skills",
            reminderDescription:
                "Continue learning about smartphone usage, UPI safety, online scams, WhatsApp privacy and cybercrime awareness.",

            continueLearning: "Continue Learning",

            footerTagline:
                "Learn Digital Skills. Stay Safe. Stay Connected.",

            copyright:
                "© 2026 DigiSaathi Digital Literacy Academy.",

            earned: "Earned",
            notEarned: "Not earned yet",
            progressLoading: "Progress loading...",

            noBadges:
                "Complete lessons to earn your DigiSaathi badges.",

            congratulations:
                "Congratulations! You have completed all 12 DigiSaathi lessons. Your learning certificate is ready.",

            incomplete:
                "You have completed {completed} of {total} lessons. Complete all lessons to earn your completion certificate.",

            printIncomplete:
                "Please complete all 12 lessons before printing your completion certificate.",

            downloadIncomplete:
                "Please complete all 12 lessons before downloading your completion certificate.",

            downloadSuccess:
                "Your certificate has been downloaded. Open the downloaded HTML file in a browser to view or print it.",

            certificateFileTitle:
                "DigiSaathi Certificate of Achievement",

            learnerFallback: "DigiSaathi Learner"
        },

        kn: {
            pageTitle: "ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಪ್ರಮಾಣಪತ್ರ - ಡಿಜಿಸಾಥಿ",

            safetyTitle: "ಸಿಮ್ಯುಲೇಶನ್ ಪರಿಸರ:",
            safetyText: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.",

            navHome: "ಮುಖಪುಟ",
            navDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            navLessons: "ಪಾಠಗಳು",
            navUPI: "UPI ಅಭ್ಯಾಸ",
            navScam: "ವಂಚನೆ ಪರಿಶೀಲನೆ",
            navVideos: "ವೀಡಿಯೊಗಳು",
            navAssistant: "ಸಹಾಯ ಸಹಾಯಕ",
            navFamily: "ಕುಟುಂಬ",
            navCertificate: "ಪ್ರಮಾಣಪತ್ರ",

            reset: "ಮರುಹೊಂದಿಸಿ",
            highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            readAloud: "🔊 ಓದಿ ಕೇಳಿಸಿ",
            stop: "⏹ ನಿಲ್ಲಿಸಿ",
            voiceNavigation: "🎤 ಧ್ವನಿ ಸಂಚರಣೆ",
            selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",

            heroTitle: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕಲಿಕೆಯ ಸಾಧನೆ",
            heroDescription:
                "ನಿಮ್ಮ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ, ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿಯನ್ನು ಸಂಭ್ರಮಿಸಿ.",

            progressTitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿ",
            completedLessons: "ಪೂರ್ಣಗೊಳಿಸಿದ ಪಾಠಗಳು",
            masteryPercentage: "ಪರಿಣತಿ ಶೇಕಡಾವಾರು",
            totalPoints: "ಒಟ್ಟು ಅಂಕಗಳು",

            academyName: "ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ",
            certificateTitle: "ಸಾಧನೆಯ ಪ್ರಮಾಣಪತ್ರ",
            presentedTo: "ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಇವರಿಗೆ ನೀಡಲಾಗಿದೆ",

            certificateDescription:
                "ಡಿಜಿಸಾಥಿ ಶೈಕ್ಷಣಿಕ ವೇದಿಕೆಯ ಮೂಲಕ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆಯ ಪ್ರಮುಖ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿತು ಅಭ್ಯಾಸ ಮಾಡಿದುದಕ್ಕಾಗಿ ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ನೀಡಲಾಗಿದೆ.",

            lessonsCompleted: "ಪೂರ್ಣಗೊಳಿಸಿದ ಪಾಠಗಳು",
            masteryAchieved: "ಸಾಧಿಸಿದ ಪರಿಣತಿ",
            dateOfIssue: "ನೀಡಿದ ದಿನಾಂಕ:",

            learningPlatform: "ಡಿಜಿಸಾಥಿ ಕಲಿಕಾ ವೇದಿಕೆ",
            learningRecognition: "ಡಿಜಿಟಲ್ ಕಲಿಕೆಯ ಮಾನ್ಯತೆ",
            learned: "ಕಲಿತಿದ್ದಾರೆ",
            digitalSafety: "ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ",

            certificateFooter:
                "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",

            statusTitle: "ಪ್ರಮಾಣಪತ್ರದ ಸ್ಥಿತಿ",
            loadingStatus:
                "ನಿಮ್ಮ ಪ್ರಗತಿ ಲೋಡ್ ಆದ ನಂತರ ಪ್ರಮಾಣಪತ್ರದ ಮಾಹಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",

            printCertificate: "🖨️ ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",
            downloadCertificate: "ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
            backDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",

            badgesTitle: "ನಿಮ್ಮ ಸಾಧನೆಯ ಬ್ಯಾಡ್ಜ್‌ಗಳು",
            badgesDescription:
                "ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಿ.",

            badgeExplorerTitle: "ಡಿಜಿಟಲ್ ಅನ್ವೇಷಕ",
            badgeExplorerDescription:
                "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕಲಿಕೆಯ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ.",

            badgeUPITitle: "ಸುರಕ್ಷಿತ UPI ಅಭ್ಯಾಸಿ",
            badgeUPIDescription:
                "ಪ್ರಮುಖ UPI ಸುರಕ್ಷತಾ ಕ್ರಮಗಳನ್ನು ಕಲಿಯಿರಿ.",

            badgeGuardianTitle: "ಪ್ರಮಾಣೀಕೃತ ಸೈಬರ್ ರಕ್ಷಕ",
            badgeGuardianDescription:
                "ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯ ಜ್ಞಾನವನ್ನು ಪ್ರದರ್ಶಿಸಿ.",

            reminderTitle: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಇನ್ನಷ್ಟು ಸುಧಾರಿಸಿ",
            reminderDescription:
                "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಕೆ, UPI ಸುರಕ್ಷತೆ, ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, WhatsApp ಗೌಪ್ಯತೆ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧಗಳ ಅರಿವಿನ ಬಗ್ಗೆ ಕಲಿಯುವುದನ್ನು ಮುಂದುವರಿಸಿ.",

            continueLearning: "ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",

            footerTagline:
                "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",

            copyright:
                "© 2026 ಡಿಜಿಸಾಥಿ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ.",

            earned: "ಗಳಿಸಲಾಗಿದೆ",
            notEarned: "ಇನ್ನೂ ಗಳಿಸಿಲ್ಲ",
            progressLoading: "ಪ್ರಗತಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",

            noBadges:
                "ಡಿಜಿಸಾಥಿ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಲು ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",

            congratulations:
                "ಅಭಿನಂದನೆಗಳು! ನೀವು ಡಿಜಿಸಾಥಿಯ ಎಲ್ಲಾ 12 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ. ನಿಮ್ಮ ಕಲಿಕಾ ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧವಾಗಿದೆ.",

            incomplete:
                "ನೀವು {total} ಪಾಠಗಳಲ್ಲಿ {completed} ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ. ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು ಎಲ್ಲಾ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",

            printIncomplete:
                "ನಿಮ್ಮ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಮುದ್ರಿಸುವ ಮೊದಲು ಎಲ್ಲಾ 12 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",

            downloadIncomplete:
                "ನಿಮ್ಮ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡುವ ಮೊದಲು ಎಲ್ಲಾ 12 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",

            downloadSuccess:
                "ನಿಮ್ಮ ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ. ಅದನ್ನು ವೀಕ್ಷಿಸಲು ಅಥವಾ ಮುದ್ರಿಸಲು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ HTML ಫೈಲ್ ಅನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ.",

            certificateFileTitle:
                "ಡಿಜಿಸಾಥಿ ಸಾಧನೆಯ ಪ್ರಮಾಣಪತ್ರ",

            learnerFallback: "ಡಿಜಿಸಾಥಿ ಕಲಿಯುವವರು"
        },

        hi: {
            pageTitle: "डिजिटल साक्षरता प्रमाणपत्र - डिजीसाथी",

            safetyTitle: "सिमुलेशन वातावरण:",
            safetyText: "असली बैंक PIN, OTP या पासवर्ड कभी दर्ज न करें।",

            navHome: "होम",
            navDashboard: "डैशबोर्ड",
            navLessons: "पाठ",
            navUPI: "UPI सिम्युलेटर",
            navScam: "धोखाधड़ी जाँच",
            navVideos: "वीडियो",
            navAssistant: "सहायता सहायक",
            navFamily: "परिवार",
            navCertificate: "प्रमाणपत्र",

            reset: "रीसेट",
            highContrast: "हाई कॉन्ट्रास्ट",
            readAloud: "🔊 ज़ोर से पढ़ें",
            stop: "⏹ रोकें",
            voiceNavigation: "🎤 आवाज़ से नेविगेशन",
            selectLanguage: "भाषा चुनें:",

            heroTitle: "आपकी डिजिटल सीखने की उपलब्धि",
            heroDescription:
                "अपने पाठ पूरे करें, डिजिटल सुरक्षा का ज्ञान बढ़ाएँ और अपनी सीखने की प्रगति का जश्न मनाएँ।",

            progressTitle: "आपकी सीखने की प्रगति",
            completedLessons: "पूरे किए गए पाठ",
            masteryPercentage: "कौशल प्रतिशत",
            totalPoints: "कुल अंक",

            academyName: "डिजिटल साक्षरता अकादमी",
            certificateTitle: "उपलब्धि प्रमाणपत्र",
            presentedTo: "यह प्रमाणपत्र प्रदान किया जाता है",

            certificateDescription:
                "डिजीसाथी शैक्षिक मंच के माध्यम से महत्वपूर्ण डिजिटल साक्षरता और ऑनलाइन सुरक्षा कौशल सीखने और उनका अभ्यास करने के लिए यह प्रमाणपत्र प्रदान किया जाता है।",

            lessonsCompleted: "पूरे किए गए पाठ",
            masteryAchieved: "प्राप्त कौशल स्तर",
            dateOfIssue: "जारी करने की तारीख:",

            learningPlatform: "डिजीसाथी शिक्षण मंच",
            learningRecognition: "डिजिटल शिक्षा की मान्यता",
            learned: "सीखा",
            digitalSafety: "डिजिटल सुरक्षा",

            certificateFooter:
                "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",

            statusTitle: "प्रमाणपत्र की स्थिति",
            loadingStatus:
                "आपकी प्रगति लोड होने के बाद प्रमाणपत्र की जानकारी यहाँ दिखाई देगी।",

            printCertificate: "🖨️ प्रिंट करें / PDF के रूप में सेव करें",
            downloadCertificate: "प्रमाणपत्र डाउनलोड करें",
            backDashboard: "डैशबोर्ड पर वापस जाएँ",

            badgesTitle: "आपके उपलब्धि बैज",
            badgesDescription:
                "सीखने की गतिविधियाँ और क्विज़ पूरे करके बैज प्राप्त करें।",

            badgeExplorerTitle: "डिजिटल खोजकर्ता",
            badgeExplorerDescription:
                "अपनी डिजिटल सीखने की यात्रा शुरू करें।",

            badgeUPITitle: "सुरक्षित UPI अभ्यासी",
            badgeUPIDescription:
                "महत्वपूर्ण UPI सुरक्षा के तरीके सीखें।",

            badgeGuardianTitle: "प्रमाणित साइबर संरक्षक",
            badgeGuardianDescription:
                "डिजिटल सुरक्षा का ज्ञान प्रदर्शित करें।",

            reminderTitle: "अपने डिजिटल कौशल को बेहतर बनाते रहें",
            reminderDescription:
                "स्मार्टफोन उपयोग, UPI सुरक्षा, ऑनलाइन धोखाधड़ी, WhatsApp गोपनीयता और साइबर अपराध जागरूकता के बारे में सीखना जारी रखें।",

            continueLearning: "सीखना जारी रखें",

            footerTagline:
                "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",

            copyright:
                "© 2026 डिजीसाथी डिजिटल साक्षरता अकादमी।",

            earned: "प्राप्त",
            notEarned: "अभी प्राप्त नहीं हुआ",
            progressLoading: "प्रगति लोड हो रही है...",

            noBadges:
                "अपने डिजीसाथी बैज प्राप्त करने के लिए पाठ पूरे करें।",

            congratulations:
                "बधाई हो! आपने डिजीसाथी के सभी 12 पाठ पूरे कर लिए हैं। आपका सीखने का प्रमाणपत्र तैयार है।",

            incomplete:
                "आपने {total} में से {completed} पाठ पूरे किए हैं। प्रमाणपत्र प्राप्त करने के लिए सभी पाठ पूरे करें।",

            printIncomplete:
                "अपना प्रमाणपत्र प्रिंट करने से पहले सभी 12 पाठ पूरे करें।",

            downloadIncomplete:
                "अपना प्रमाणपत्र डाउनलोड करने से पहले सभी 12 पाठ पूरे करें।",

            downloadSuccess:
                "आपका प्रमाणपत्र डाउनलोड हो गया है। इसे देखने या प्रिंट करने के लिए डाउनलोड की गई HTML फ़ाइल को ब्राउज़र में खोलें।",

            certificateFileTitle:
                "डिजीसाथी उपलब्धि प्रमाणपत्र",

            learnerFallback: "डिजीसाथी शिक्षार्थी"
        }
    };

    // =========================================
    // ELEMENT REFERENCES
    // =========================================

    function getElements() {
        const ids = [
            "languageSelect",
            "certificateLessons",
            "certificateMastery",
            "certificatePoints",
            "certificateUserName",
            "certificateCompletedCount",
            "certificateFinalMastery",
            "certificateDate",
            "certificateStatusText",
            "certificate",
            "printCertificate",
            "downloadCertificate",
            "badgeExplorerStatus",
            "badgeUPIStatus",
            "badgeGuardianStatus"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });
    }

    // =========================================
    // LANGUAGE
    // =========================================

    function getLanguage() {
        const selected =
            elements.languageSelect?.value;

        const appLanguage =
            window.DigiSaathi?.language;

        const saved =
            localStorage.getItem(LANGUAGE_KEY);

        const language =
            selected || appLanguage || saved || "en";

        return translations[language] ? language : "en";
    }

    function t(key, replacements = {}) {
        const language = getLanguage();

        let value =
            translations[language][key] ??
            translations.en[key] ??
            key;

        Object.entries(replacements).forEach(([name, replacement]) => {
            value = value.replaceAll(
                `{${name}}`,
                String(replacement)
            );
        });

        return value;
    }

    function applyTranslations() {
        const language = getLanguage();

        document.documentElement.lang = language;

        document.title = t("pageTitle");

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (translations[language][key] !== undefined) {
                element.textContent = translations[language][key];
            }
        });

        updateCertificateDisplay();
    }

    // =========================================
    // SAFE NUMBER CONVERSION
    // =========================================

    function safeNumber(value) {
        const number = Number(value);

        if (!Number.isFinite(number)) {
            return 0;
        }

        return Math.max(0, number);
    }

    // =========================================
    // READ LOCAL PROGRESS
    // =========================================

    function readLocalProgress() {
        for (const key of PROGRESS_KEYS) {
            try {
                const saved = localStorage.getItem(key);

                if (!saved) {
                    continue;
                }

                const data = JSON.parse(saved);

                if (Array.isArray(data)) {
                    return {
                        completedLessons: data
                    };
                }

                if (data && typeof data === "object") {
                    return data;
                }

            } catch (error) {
                console.warn(
                    "Could not read DigiSaathi progress:",
                    key,
                    error
                );
            }
        }

        return {};
    }

    // =========================================
    // COMPLETED LESSON COUNT
    // =========================================

    function getCompletedCount(progress) {
        const completed =
            progress.completedLessons ??
            progress.completed ??
            progress.lessonsCompleted ??
            [];

        if (Array.isArray(completed)) {
            return Math.min(
                TOTAL_LESSONS,
                new Set(completed.map(String)).size
            );
        }

        if (completed && typeof completed === "object") {
            const completedItems = Object.values(completed)
                .filter(value => {
                    return value === true ||
                        value === "completed" ||
                        value?.completed === true;
                });

            return Math.min(
                TOTAL_LESSONS,
                completedItems.length
            );
        }

        return Math.min(
            TOTAL_LESSONS,
            safeNumber(completed)
        );
    }

    // =========================================
    // POINTS
    // =========================================

    function getTotalPoints(progress) {
        return safeNumber(
            progress.totalPoints ??
            progress.points ??
            progress.score ??
            progress.earnedPoints ??
            0
        );
    }

    // =========================================
    // LEARNER NAME
    // =========================================

    async function getLearnerName() {
        try {
            if (window.DigiSaathi?.apiRequest) {
                const response =
                    await window.DigiSaathi.apiRequest("/api/dashboard");

                const name =
                    response?.user?.fullName ||
                    response?.user?.full_name ||
                    response?.user?.name ||
                    response?.user?.username;

                if (name) {
                    return String(name);
                }
            }
        } catch (error) {
            console.warn(
                "Could not retrieve learner name:",
                error
            );
        }

        const localName =
            localStorage.getItem("digisaathi_user_name");

        if (localName) {
            return localName;
        }

        return t("learnerFallback");
    }

    // =========================================
    // MASTERY
    // =========================================

    function calculateMastery(count, progress) {
        const calculated = Math.round(
            (count / TOTAL_LESSONS) * 100
        );

        const savedMastery = safeNumber(
            progress.mastery ??
            progress.masteryPercent ??
            0
        );

        return Math.min(
            100,
            calculated,
            savedMastery > 0 ? savedMastery : calculated
        );
    }

    // =========================================
    // DATE
    // =========================================

    function formatDate() {
        const language = getLanguage();

        const locales = {
            en: "en-IN",
            kn: "kn-IN",
            hi: "hi-IN"
        };

        return new Intl.DateTimeFormat(
            locales[language],
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        ).format(new Date());
    }

    // =========================================
    // BADGES
    // =========================================

    function updateBadges() {
        const badgeStatuses = [
            {
                element: elements.badgeExplorerStatus,
                earned: completedCount >= 1
            },
            {
                element: elements.badgeUPIStatus,
                earned: completedCount >= 4
            },
            {
                element: elements.badgeGuardianStatus,
                earned: completedCount >= TOTAL_LESSONS
            }
        ];

        badgeStatuses.forEach(item => {
            if (!item.element) return;

            item.element.textContent = item.earned
                ? t("earned")
                : t("notEarned");

            item.element.dataset.earned =
                String(item.earned);
        });
    }

    function getBadges(count) {
        const badges = [];

        if (count >= 1) {
            badges.push("Digital Explorer");
        }

        if (count >= 4) {
            badges.push("Safe UPI Practitioner");
        }

        if (count >= TOTAL_LESSONS) {
            badges.push("Certified Cyber Guardian");
        }

        return badges;
    }

    // =========================================
    // CERTIFICATE STATUS
    // =========================================

    function showCertificateMessage(message, type) {
        if (!elements.certificateStatusText) return;

        elements.certificateStatusText.textContent = message;

        const statusBox =
            document.getElementById("certificateStatus");

        if (statusBox) {
            statusBox.dataset.type = type;
        }
    }

    // =========================================
    // UPDATE DISPLAY
    // =========================================

    function updateCertificateDisplay() {
        if (!elements.certificate) return;

        const countText =
            `${completedCount} / ${TOTAL_LESSONS}`;

        const masteryText = `${mastery}%`;

        if (elements.certificateLessons) {
            elements.certificateLessons.textContent = countText;
        }

        if (elements.certificateMastery) {
            elements.certificateMastery.textContent = masteryText;
        }

        if (elements.certificatePoints) {
            elements.certificatePoints.textContent =
                String(totalPoints);
        }

        if (elements.certificateUserName) {
            elements.certificateUserName.textContent =
                learnerName;
        }

        if (elements.certificateCompletedCount) {
            elements.certificateCompletedCount.textContent =
                countText;
        }

        if (elements.certificateFinalMastery) {
            elements.certificateFinalMastery.textContent =
                masteryText;
        }

        if (elements.certificateDate) {
            elements.certificateDate.textContent =
                formatDate();
        }

        const eligible =
            completedCount >= TOTAL_LESSONS;

        if (elements.printCertificate) {
            elements.printCertificate.disabled = !eligible;
        }

        if (elements.downloadCertificate) {
            elements.downloadCertificate.disabled = !eligible;
        }

        if (eligible) {
            showCertificateMessage(
                t("congratulations"),
                "success"
            );
        } else {
            showCertificateMessage(
                t("incomplete", {
                    completed: completedCount,
                    total: TOTAL_LESSONS
                }),
                "info"
            );
        }

        updateBadges();
    }

    // =========================================
    // LOAD AND UPDATE CERTIFICATE
    // =========================================
    
async function updateCertificate() {
    try {
        if (!window.DigiSaathi?.apiRequest) {
            throw new Error("Account API is unavailable.");
        }

        // Get progress for the currently logged-in account.
        const response = await window.DigiSaathi.apiRequest(
            "/api/dashboard"
        );

        if (
            !response ||
            !response.success ||
            !response.user ||
            !response.progress
        ) {
            throw new Error("Could not load account progress.");
        }

        // Use server-side account progress, not shared localStorage.
        currentProgress = response.progress;

        completedCount = getCompletedCount(currentProgress);

        mastery = calculateMastery(
            completedCount,
            currentProgress
        );

        totalPoints = getTotalPoints(currentProgress);

        learnerName =
            response.user.fullName ||
            response.user.full_name ||
            response.user.username ||
            t("learnerFallback");

        applyTranslations();

    } catch (error) {
        console.error("Certificate loading error:", error);

        // Do not display another account's locally stored progress.
        currentProgress = {};
        completedCount = 0;
        mastery = 0;
        totalPoints = 0;
        learnerName = t("learnerFallback");

        applyTranslations();

        showCertificateMessage(
            "Unable to load your account progress. Please log in again and refresh.",
            "error"
        );
    }
}



    // =========================================
    // PRINT CERTIFICATE
    // =========================================

    function printCertificate() {
        if (completedCount < TOTAL_LESSONS) {
            showCertificateMessage(
                t("printIncomplete"),
                "error"
            );

            return;
        }

        window.print();
    }

    // =========================================
    // DOWNLOAD CERTIFICATE AS HTML
    // =========================================

    function downloadCertificate() {
        if (completedCount < TOTAL_LESSONS) {
            showCertificateMessage(
                t("downloadIncomplete"),
                "error"
            );

            return;
        }

        const certificate =
            document.getElementById("certificate");

        if (!certificate) return;

        const language = getLanguage();

        const certificateHTML = `
<!DOCTYPE html>
<html lang="${language}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${t("certificateFileTitle")}</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f6f8;
            padding: 30px;
            margin: 0;
        }

        .certificate-card {
            max-width: 950px;
            margin: 20px auto;
            padding: 25px;
            background: white;
            border: 8px double #b08d35;
            box-sizing: border-box;
        }

        .certificate-border {
            border: 2px solid #b08d35;
            padding: 35px;
            text-align: center;
        }

        .certificate-top {
            margin-bottom: 30px;
        }

        .certificate-logo {
            font-size: 45px;
        }

        .certificate-top h2 {
            font-size: 30px;
            margin: 10px 0;
        }

        .certificate-top p {
            letter-spacing: 3px;
        }

        .certificate-content h1 {
            font-size: 34px;
            margin: 35px 0 20px;
        }

        .certificate-user-name {
            font-size: 32px;
            color: #8a6b20;
            margin: 20px 0;
        }

        .certificate-description {
            max-width: 650px;
            margin: 25px auto;
            line-height: 1.8;
        }

        .certificate-divider {
            width: 60%;
            margin: 20px auto;
            border-top: 2px solid #b08d35;
        }

        .certificate-statistics {
            display: flex;
            justify-content: center;
            gap: 60px;
            margin: 30px 0;
        }

        .certificate-statistics div {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .certificate-statistics strong {
            font-size: 22px;
        }

        .certificate-footer {
            display: flex;
            justify-content: space-around;
            align-items: center;
            gap: 20px;
            margin-top: 40px;
        }

        .certificate-seal {
            border: 3px solid #b08d35;
            border-radius: 50%;
            width: 110px;
            height: 110px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 5px;
        }

        .certificate-seal span {
            font-size: 25px;
        }

        .certificate-bottom {
            margin-top: 35px;
            font-weight: bold;
        }

        @media print {
            body {
                background: white;
                padding: 0;
            }

            .certificate-card {
                margin: 0 auto;
                page-break-inside: avoid;
            }
        }

        @media (max-width: 600px) {
            .certificate-border {
                padding: 15px;
            }

            .certificate-statistics,
            .certificate-footer {
                flex-direction: column;
                gap: 20px;
            }

            .certificate-content h1 {
                font-size: 25px;
            }
        }
    </style>
</head>

<body>
    ${certificate.outerHTML}
</body>
</html>`;

        const blob = new Blob(
            [certificateHTML],
            { type: "text/html;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "DigiSaathi-Certificate.html";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showCertificateMessage(
            t("downloadSuccess"),
            "success"
        );
    }

    // =========================================
    // LANGUAGE CHANGE
    // =========================================

    function handleLanguageChange() {
        const selectedLanguage =
            elements.languageSelect?.value;

        if (
            selectedLanguage &&
            translations[selectedLanguage]
        ) {
            localStorage.setItem(
                LANGUAGE_KEY,
                selectedLanguage
            );

            if (window.DigiSaathi) {
                window.DigiSaathi.language =
                    selectedLanguage;
            }
        }

        applyTranslations();
    }

    // =========================================
    // EVENT LISTENERS
    // =========================================

    function setupEventListeners() {
        elements.languageSelect?.addEventListener(
            "change",
            handleLanguageChange
        );

        elements.printCertificate?.addEventListener(
            "click",
            printCertificate
        );

        elements.downloadCertificate?.addEventListener(
            "click",
            downloadCertificate
        );

        document.addEventListener(
            "digisaathi:languageChanged",
            applyTranslations
        );

        window.addEventListener(
            "digisaathi:languageChanged",
            applyTranslations
        );

        document.addEventListener(
            "languageChanged",
            applyTranslations
        );

        window.addEventListener(
            "languageChanged",
            applyTranslations
        );

        window.addEventListener(
            "storage",
            event => {
                if (event.key === LANGUAGE_KEY) {
                    applyTranslations();
                }

                if (PROGRESS_KEYS.includes(event.key)) {
                    updateCertificate();
                }
            }
        );
    }

    // =========================================
    // INITIALIZE
    // =========================================

    async function initializeCertificate() {
        getElements();

        const missing = [
            "certificate",
            "certificateUserName",
            "certificateStatusText",
            "printCertificate",
            "downloadCertificate"
        ].filter(id => !document.getElementById(id));

        if (missing.length > 0) {
            console.error(
                "Certificate page is missing required elements:",
                missing
            );

            return;
        }

        setupEventListeners();

        const savedLanguage =
            localStorage.getItem(LANGUAGE_KEY);

        if (
            savedLanguage &&
            translations[savedLanguage] &&
            elements.languageSelect
        ) {
            elements.languageSelect.value =
                savedLanguage;
        }

        await updateCertificate();
    }

    document.addEventListener(
        "DOMContentLoaded",
        initializeCertificate
    );

    // Public methods
    window.DigiSaathiCertificate = {
        updateCertificate,
        getBadges
    };

})();
