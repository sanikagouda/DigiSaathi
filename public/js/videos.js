
(() => {
    "use strict";

    const videos = [
        {
            icon: "📱",
            links: [
                "https://youtu.be/W7b5_cM_nys?si=W6Zpr0o17z59wxjG",
                "https://youtu.be/c20hwOAVjgo?si=yZ0WKntaBAhnyUgL",
                "https://youtu.be/W4NeW_9FQd0?si=ZRvSqTHADbnS8aO_"
            ]
        },
        {
            icon: "💳",
            links: [
                "https://youtu.be/eseJdoW6AwE?si=9L7UoSZzHuNVb3pS",
                "https://youtu.be/ibmKU_1xCGo?si=Woc1MMtbEc8d3EA0",
                "https://youtu.be/EAux2r3AO3E?si=AkcA0FpjpSHn0gfE"
            ]
        },
        {
            icon: "🚨",
            links: [
                "https://youtu.be/XIe27xh_N0A?si=5-pUzECVvrqftxab",
                "https://youtu.be/paHS5h3SWFc?si=mcMG-JxLbbnuji1k",
                "https://youtu.be/hKVMYtEzR00?si=XeF2evnmehL7XSAb"
            ]
        },
        {
            icon: "💬",
            links: [
                "https://youtu.be/sghayXZ_RK0?si=n25PQwNFD22yWP8G",
                "https://youtu.be/m8fHV0M0nsg?si=jxm4ZFAfRK2xFADx",
                "https://youtu.be/hUjrcS6WDBA?si=6rPhLmV0GiQI0tuB"
            ]
        },
        {
            icon: "🏦",
            links: [
                "https://youtu.be/LM1a9j5PVPk?si=qC0L1NkrjOOy5nCx",
                "https://youtu.be/rRNxBqlMYhw?si=e84tU32T9cowiG8L",
                "https://youtu.be/m13rWKIVwuA?si=1LEyK2fACby1qwWy"
            ]
        },
        {
            icon: "🏛️",
            links: [
                "https://youtu.be/dCfm02wulhw?si=8fy2C7ErpvnLWBt-",
                "https://youtu.be/iuxpBsL0C58?si=nTFQFyHMlXlOPbK6s",
                "https://youtu.be/-s2o9ngAWE4?si=E3TU0JetPwP0blkD"
            ]
        },
        {
            icon: "🩺",
            links: [
                "https://youtu.be/EG3dFFqT6LI?si=c-rVj0myGS6iy2hF",
                "https://youtu.be/eFcsscnDTrw?si=vZgIL_CP4lk-eaf1",
                "https://youtu.be/uTBwA4nfbGQ?si=110TtOlSclru9w8_"
            ]
        },
        {
            icon: "🛡️",
            links: [
                "https://www.youtube.com/live/qS4ViqnjkC8?si=wSy7Rwl96LKK0c4-",
                "https://youtu.be/rz6oZIDDCI4?si=5cxjOW1uINbeinVm",
                "https://youtu.be/ggt92gL5yV0?si=TLMEVMyva3xM7p2_"
            ]
        }
    ];

    const translations = {
        en: {
            safetyTitle: "SIMULATION ENVIRONMENT:",
            safetyText: "Never enter real Bank PINs, OTPs, or Passwords.",
            home: "Home", dashboard: "Dashboard", lessons: "Lessons",
            upi: "UPI Simulator", scam: "Scam Checker",
            whatsapp: "WhatsApp Lab", videos: "Videos",
            assistant: "Help Assistant", family: "Family",
            reset: "Reset", contrast: "High Contrast",
            read: "🔊 Read Aloud", stop: "⏹ Stop",
            voice: "🎤 Voice Navigation", selectLanguage: "Select Language:",
            pageTitle: "Digital Learning Video Library",
            intro: "Learn digital technology through simple video tutorials.",
            intro2: "Choose a topic and watch a tutorial in your preferred language.",
            languageTitle: "Learn in Your Preferred Language",
            languageDescription: "DigiSaathi supports English, Kannada and Hindi to make digital learning easier.",
            externalNotice: "Video links open YouTube in a new tab. Check the publisher before following instructions.",
            exploreTitle: "Explore Video Tutorials",
            exploreDescription: "Choose a language for each topic.",
            watch: ["English Videos", "Kannada Videos", "Hindi Videos"],
            topics: [
                ["Smartphone Basics", "Learn to use a smartphone, make calls, adjust settings and install applications safely."],
                ["UPI Payment Safety", "Understand UPI payments, QR codes, payment requests and PIN safety."],
                ["Online Scam Awareness", "Learn to identify fake lottery messages, suspicious calls and online fraud attempts."],
                ["WhatsApp Basics and Privacy", "Learn messaging, video calls, privacy settings and safe communication."],
                ["Online Banking Safety", "Understand online banking, ATM safety and ways to protect banking information."],
                ["DigiLocker and Government Services", "Discover Indian digital government services and how to use them carefully."],
                ["Online Healthcare Services", "Learn about online doctor consultations and digital healthcare services."],
                ["Cybercrime Awareness", "Learn about cybercrime prevention and reporting suspicious activity."]
            ],
            tipsTitle: "Tips for Watching Tutorials Safely",
            tips: [
                "Prefer official government and trusted educational channels.",
                "Do not follow instructions that ask for OTPs or banking PINs.",
                "Do not install unknown applications recommended by strangers.",
                "Do not share personal information in video comments.",
                "Ask a trusted person if you are unsure about a tutorial."
            ],
            resourcesTitle: "Useful Official Learning Resources",
            digilocker: "DigiLocker Official Website",
            cyberPortal: "National Cyber Crime Reporting Portal",
            keepLearning: "Keep Learning!",
            keepLearningText: "Watch, practise and improve your digital knowledge at your own pace.",
            exploreLessons: "Explore Lessons",
            dashboardButton: "Go to Dashboard",
            tagline: "Learn Digital Skills. Stay Safe. Stay Connected.",
            copyright: "© 2026 DigiSaathi Digital Literacy Academy."
        },

        kn: {
            safetyTitle: "ಅಭ್ಯಾಸದ ಪರಿಸರ:",
            safetyText: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಬೇಡಿ.",
            home: "ಮುಖಪುಟ", dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", lessons: "ಪಾಠಗಳು",
            upi: "UPI ಅಭ್ಯಾಸ", scam: "ವಂಚನೆ ಪರಿಶೀಲಕ",
            whatsapp: "WhatsApp ಅಭ್ಯಾಸ", videos: "ವೀಡಿಯೊಗಳು",
            assistant: "ಸಹಾಯ ಸಹಾಯಕ", family: "ಕುಟುಂಬ",
            reset: "ಮರುಹೊಂದಿಸಿ", contrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            read: "🔊 ಓದಿ", stop: "⏹ ನಿಲ್ಲಿಸಿ",
            voice: "🎤 ಧ್ವನಿ ನ್ಯಾವಿಗೇಶನ್", selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
            pageTitle: "ಡಿಜಿಟಲ್ ಕಲಿಕೆಯ ವೀಡಿಯೊ ಗ್ರಂಥಾಲಯ",
            intro: "ಸರಳ ವೀಡಿಯೊ ಪಾಠಗಳ ಮೂಲಕ ಡಿಜಿಟಲ್ ತಂತ್ರಜ್ಞಾನವನ್ನು ಕಲಿಯಿರಿ.",
            intro2: "ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಪಾಠವನ್ನು ವೀಕ್ಷಿಸಿ.",
            languageTitle: "ನಿಮ್ಮ ಇಷ್ಟದ ಭಾಷೆಯಲ್ಲಿ ಕಲಿಯಿರಿ",
            languageDescription: "DigiSaathi ಸುಲಭ ಕಲಿಕೆಗಾಗಿ ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿಯನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.",
            externalNotice: "ವೀಡಿಯೊ ಲಿಂಕ್‌ಗಳು YouTube ನಲ್ಲಿ ತೆರೆಯುತ್ತವೆ. ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸುವ ಮೊದಲು ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ.",
            exploreTitle: "ವೀಡಿಯೊ ಪಾಠಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            exploreDescription: "ಪ್ರತಿ ವಿಷಯಕ್ಕೆ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            watch: ["ಇಂಗ್ಲಿಷ್ ವೀಡಿಯೊಗಳು", "ಕನ್ನಡ ವೀಡಿಯೊಗಳು", "ಹಿಂದಿ ವೀಡಿಯೊಗಳು"],
            topics: [
                ["ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲಭೂತಗಳು", "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸುವುದು, ಕರೆ ಮಾಡುವುದು, ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬದಲಾಯಿಸುವುದು ಮತ್ತು ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸ್ಥಾಪಿಸುವುದನ್ನು ಕಲಿಯಿರಿ."],
                ["UPI ಪಾವತಿ ಸುರಕ್ಷತೆ", "UPI ಪಾವತಿಗಳು, QR ಕೋಡ್‌ಗಳು, ಪಾವತಿ ವಿನಂತಿಗಳು ಮತ್ತು PIN ಸುರಕ್ಷತೆಯನ್ನು ತಿಳಿಯಿರಿ."],
                ["ಆನ್‌ಲೈನ್ ವಂಚನೆ ಅರಿವು", "ನಕಲಿ ಲಾಟರಿ ಸಂದೇಶಗಳು, ಅನುಮಾನಾಸ್ಪದ ಕರೆಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ."],
                ["WhatsApp ಮೂಲಭೂತಗಳು ಮತ್ತು ಗೌಪ್ಯತೆ", "ಸಂದೇಶಗಳು, ವೀಡಿಯೊ ಕರೆಗಳು, ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಸಂವಹನವನ್ನು ಕಲಿಯಿರಿ."],
                ["ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಸುರಕ್ಷತೆ", "ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್, ATM ಸುರಕ್ಷತೆ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸುವುದನ್ನು ತಿಳಿಯಿರಿ."],
                ["DigiLocker ಮತ್ತು ಸರ್ಕಾರಿ ಸೇವೆಗಳು", "ಭಾರತದ ಡಿಜಿಟಲ್ ಸರ್ಕಾರಿ ಸೇವೆಗಳು ಮತ್ತು ಅವುಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಬಳಸುವುದನ್ನು ತಿಳಿಯಿರಿ."],
                ["ಆನ್‌ಲೈನ್ ಆರೋಗ್ಯ ಸೇವೆಗಳು", "ಆನ್‌ಲೈನ್ ವೈದ್ಯರ ಸಮಾಲೋಚನೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕಲಿಯಿರಿ."],
                ["ಸೈಬರ್ ಅಪರಾಧ ಅರಿವು", "ಸೈಬರ್ ಅಪರಾಧ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಚಟುವಟಿಕೆ ವರದಿ ಮಾಡುವುದನ್ನು ಕಲಿಯಿರಿ."]
            ],
            tipsTitle: "ವೀಡಿಯೊಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವೀಕ್ಷಿಸುವ ಸಲಹೆಗಳು",
            tips: [
                "ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಶೈಕ್ಷಣಿಕ ಚಾನೆಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                "OTP ಅಥವಾ ಬ್ಯಾಂಕ್ PIN ಕೇಳುವ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಬೇಡಿ.",
                "ಅಪರಿಚಿತರು ಸೂಚಿಸುವ ಅಪರಿಚಿತ ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಬೇಡಿ.",
                "ವೀಡಿಯೊ ಕಾಮೆಂಟ್‌ಗಳಲ್ಲಿ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಪಾಠದ ಬಗ್ಗೆ ಅನುಮಾನವಿದ್ದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯನ್ನು ಕೇಳಿ."
            ],
            resourcesTitle: "ಉಪಯುಕ್ತ ಅಧಿಕೃತ ಕಲಿಕಾ ಸಂಪನ್ಮೂಲಗಳು",
            digilocker: "DigiLocker ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",
            cyberPortal: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",
            keepLearning: "ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ!",
            keepLearningText: "ನಿಮ್ಮ ಸಮಯಕ್ಕೆ ತಕ್ಕಂತೆ ವೀಕ್ಷಿಸಿ, ಅಭ್ಯಾಸ ಮಾಡಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ.",
            exploreLessons: "ಪಾಠಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            dashboardButton: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ",
            tagline: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯ ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            copyright: "© 2026 DigiSaathi ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ."
        },

        hi: {
            safetyTitle: "अभ्यास का वातावरण:",
            safetyText: "असली बैंक PIN, OTP या पासवर्ड कभी दर्ज न करें।",
            home: "होम", dashboard: "डैशबोर्ड", lessons: "पाठ",
            upi: "UPI अभ्यास", scam: "घोटाला जाँचकर्ता",
            whatsapp: "WhatsApp अभ्यास", videos: "वीडियो",
            assistant: "सहायता सहायक", family: "परिवार",
            reset: "रीसेट", contrast: "हाई कॉन्ट्रास्ट",
            read: "🔊 पढ़ें", stop: "⏹ रोकें",
            voice: "🎤 वॉइस नेविगेशन", selectLanguage: "भाषा चुनें:",
            pageTitle: "डिजिटल सीखने की वीडियो लाइब्रेरी",
            intro: "सरल वीडियो ट्यूटोरियल के माध्यम से डिजिटल तकनीक सीखें।",
            intro2: "विषय चुनें और अपनी पसंदीदा भाषा में ट्यूटोरियल देखें।",
            languageTitle: "अपनी पसंदीदा भाषा में सीखें",
            languageDescription: "DigiSaathi आसान सीखने के लिए अंग्रेज़ी, कन्नड़ और हिंदी का समर्थन करता है।",
            externalNotice: "वीडियो लिंक YouTube पर नए टैब में खुलेंगे। निर्देशों का पालन करने से पहले स्रोत जाँचें।",
            exploreTitle: "वीडियो ट्यूटोरियल देखें",
            exploreDescription: "हर विषय के लिए अपनी भाषा चुनें।",
            watch: ["अंग्रेज़ी वीडियो", "कन्नड़ वीडियो", "हिंदी वीडियो"],
            topics: [
                ["स्मार्टफोन की मूल बातें", "स्मार्टफोन चलाना, कॉल करना, सेटिंग बदलना और ऐप सुरक्षित रूप से इंस्टॉल करना सीखें।"],
                ["UPI भुगतान सुरक्षा", "UPI भुगतान, QR कोड, भुगतान अनुरोध और PIN सुरक्षा समझें।"],
                ["ऑनलाइन धोखाधड़ी जागरूकता", "नकली लॉटरी संदेश, संदिग्ध कॉल और ऑनलाइन धोखाधड़ी पहचानना सीखें।"],
                ["WhatsApp की मूल बातें और गोपनीयता", "मैसेज, वीडियो कॉल, गोपनीयता सेटिंग और सुरक्षित बातचीत सीखें।"],
                ["ऑनलाइन बैंकिंग सुरक्षा", "ऑनलाइन बैंकिंग, ATM सुरक्षा और बैंकिंग जानकारी की सुरक्षा समझें।"],
                ["DigiLocker और सरकारी सेवाएँ", "भारत की डिजिटल सरकारी सेवाओं और उनके सुरक्षित उपयोग के बारे में जानें।"],
                ["ऑनलाइन स्वास्थ्य सेवाएँ", "ऑनलाइन डॉक्टर परामर्श और डिजिटल स्वास्थ्य सेवाओं के बारे में जानें।"],
                ["साइबर अपराध जागरूकता", "साइबर अपराध रोकथाम और संदिग्ध गतिविधि की रिपोर्ट करना सीखें।"]
            ],
            tipsTitle: "ट्यूटोरियल सुरक्षित रूप से देखने के सुझाव",
            tips: [
                "सरकारी और विश्वसनीय शैक्षिक चैनल चुनें।",
                "OTP या बैंक PIN माँगने वाले निर्देशों का पालन न करें।",
                "अजनबियों द्वारा सुझाए गए अनजान ऐप इंस्टॉल न करें।",
                "वीडियो टिप्पणियों में निजी जानकारी साझा न करें।",
                "ट्यूटोरियल को लेकर संदेह हो तो किसी भरोसेमंद व्यक्ति से पूछें।"
            ],
            resourcesTitle: "उपयोगी आधिकारिक सीखने के संसाधन",
            digilocker: "DigiLocker आधिकारिक वेबसाइट",
            cyberPortal: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",
            keepLearning: "सीखना जारी रखें!",
            keepLearningText: "अपनी गति से वीडियो देखें, अभ्यास करें और डिजिटल ज्ञान बढ़ाएँ।",
            exploreLessons: "पाठ देखें",
            dashboardButton: "डैशबोर्ड पर जाएँ",
            tagline: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            copyright: "© 2026 DigiSaathi डिजिटल साक्षरता अकादमी।"
        }
    };

    function getLanguage() {
    const savedLanguage =
        localStorage.getItem("digisaathi_language");

    const appLanguage =
        window.DigiSaathi?.language;

    const selectorLanguage =
        document.getElementById("languageSelect")?.value;

    const language =
        savedLanguage ||
        appLanguage ||
        selectorLanguage ||
        "en";

    return translations[language] ? language : "en";
}

    function translatePage() {
        const lang = getLanguage();
        const t = translations[lang];

        document.documentElement.lang = lang;

        document.querySelectorAll("[data-video-i18n]").forEach(element => {
            const key = element.dataset.videoI18n;
            if (t[key] !== undefined) {
                element.textContent = t[key];
            }
        });

        const selector = document.getElementById("languageSelect");
        if (selector && selector.value !== lang) {
            selector.value = lang;
        }

        renderVideos(lang);
        renderTips(lang);
    }

    function renderVideos(lang) {
        const grid = document.getElementById("videoGrid");
        if (!grid) return;

        const t = translations[lang];
        grid.replaceChildren();

        videos.forEach((video, index) => {
            const topic = t.topics[index];
            const card = document.createElement("article");
            card.className = "video-card";

            const thumbnail = document.createElement("div");
            thumbnail.className = "video-thumbnail";
            thumbnail.textContent = video.icon;

            const heading = document.createElement("h3");
            heading.textContent = `${index + 1}. ${topic[0]}`;

            const description = document.createElement("p");
            description.textContent = topic[1];

            const links = document.createElement("div");
            links.className = "video-language-links";

            video.links.forEach((url, languageIndex) => {
                const link = document.createElement("a");
                link.href = url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = t.watch[languageIndex];
                links.appendChild(link);
            });

            card.append(thumbnail, heading, description, links);
            grid.appendChild(card);
        });
    }

    function renderTips(lang) {
        const list = document.getElementById("videoSafetyTips");
        if (!list) return;

        list.replaceChildren();

        translations[lang].tips.forEach(tip => {
            const item = document.createElement("li");
            item.textContent = tip;
            list.appendChild(item);
        });
    }

    function initializeVideos() {
        const selector = document.getElementById("languageSelect");

        if (selector) {
            selector.addEventListener("change", () => {
                const lang = selector.value;

                if (!translations[lang]) return;

                localStorage.setItem("digisaathi_language", lang);

                if (window.DigiSaathi) {
                    window.DigiSaathi.language = lang;
                }

                translatePage();

                document.dispatchEvent(
                    new CustomEvent("digisaathi:languageChanged", {
                        detail: { language: lang }
                    })
                );
            });
        }

        translatePage();

        document.addEventListener("digisaathi:languageChanged", translatePage);
    }

    document.addEventListener("DOMContentLoaded", initializeVideos);
})();
