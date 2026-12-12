
(() => {
    "use strict";

    const translations = {
        en: {
            safetyBanner: "SIMULATION ENVIRONMENT: Never enter real Bank PINs, OTPs, or Passwords.",
            home: "Home",
            dashboard: "Dashboard",
            lessons: "Lessons",
            upi: "UPI Simulator",
            scam: "Scam Checker",
            videos: "Videos",
            family: "Family",
            language: "Select Language:",
            highContrast: "High Contrast",
            readAloud: "🔊 Read Aloud",
            stop: "⏹ Stop",
            voice: "🎤 Voice Navigation",
            reset: "Reset",
            title: "Online Scam Detection Checker",
            intro1: "Learn how to recognise suspicious messages and protect yourself from online fraud.",
            intro2: "Paste a fictional or non-sensitive message below to understand possible warning signs.",
            privacyTitle: "Protect Your Personal Information",
            privacy1: "Do not paste real OTPs, passwords, UPI PINs, bank account details, Aadhaar numbers, phone numbers or other private information.",
            privacy2: "This checker uses a simple educational keyword-based analysis. It cannot guarantee whether a message is genuine or fraudulent.",
            checkerTitle: "Check a Suspicious Message",
            checkerIntro: "Enter an example message to learn about its possible warning signs.",
            enterMessage: "Enter Example Message",
            placeholder: "Example: Congratulations! You won a lottery prize. Click this suspicious link immediately.",
            maxLength: "Maximum 2000 characters. Do not enter private information.",
            check: "Check Message",
            clear: "Clear",
            samplesTitle: "Try These Practice Examples",
            samplesIntro: "Select an example to understand common warning signs.",
            sample1: "🎁 Fake Lottery Message",
            sample2: "🏦 Fake Bank KYC Alert",
            sample3: "⚡ Fake Electricity Alert",
            sample4: "📩 Suspicious Forwarded Message",
            resultTitle: "Message Analysis",
            riskNotChecked: "Risk not checked",
            warnings: "Possible Warning Signs",
            advice: "Recommended Safety Actions",
            disclaimer: "This is an educational assessment, not a verified fraud investigation.",
            commonTitle: "Common Online Scam Warning Signs",
            common1Title: "🎁 Unexpected Prizes",
            common1Text: "Be careful when an unknown person claims you have won a lottery or a valuable prize.",
            common2Title: "🔐 Requests for OTP or PIN",
            common2Text: "Never share an OTP, UPI PIN or password with another person.",
            common3Title: "🔗 Unknown Links",
            common3Text: "Avoid opening unfamiliar links received through SMS, email or messaging applications.",
            common4Title: "⏰ Urgent Threats",
            common4Text: "Messages threatening immediate account blocking or service disconnection may be suspicious.",
            reportTitle: "Where to Report Cybercrime in India",
            reportText: "If you suspect financial cybercrime, inform a trusted adult or family member and contact the appropriate official service.",
            financialHelpline: "Cyber financial fraud helpline:",
            emergencyHelpline: "Emergency helpline:",
            portal: "National Cyber Crime Reporting Portal",
            bottomTitle: "Stay Alert. Stay Safe.",
            bottomText: "Learning to identify warning signs is an important step towards digital safety.",
            backLessons: "Back to Lessons",
            whatsapp: "Try WhatsApp Safety Lab",
            footerText: "Learn Digital Skills. Stay Safe. Stay Connected.",
            footerCopyright: "© 2026 DigiSaathi Digital Literacy Academy.",
            sample1Text: "Congratulations! You won a lottery prize. Pay a processing fee immediately to claim your reward.",
            sample2Text: "URGENT: Your bank KYC is suspended. Click this unfamiliar link immediately to avoid account blocking.",
            sample3Text: "Your electricity connection will be disconnected today. Contact this unknown number immediately to prevent disconnection.",
            sample4Text: "Forward this message to ten people immediately to receive a free gift."
        },

        kn: {
            safetyBanner: "ಅಭ್ಯಾಸ ಪರಿಸರ: ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.",
            home: "ಮುಖಪುಟ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            lessons: "ಪಾಠಗಳು",
            upi: "UPI ಅಭ್ಯಾಸ",
            scam: "ವಂಚನೆ ಪರಿಶೀಲಕ",
            videos: "ವೀಡಿಯೊಗಳು",
            family: "ಕುಟುಂಬ",
            language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
            highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            readAloud: "🔊 ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
            stop: "⏹ ನಿಲ್ಲಿಸಿ",
            voice: "🎤 ಧ್ವನಿ ನ್ಯಾವಿಗೇಶನ್",
            reset: "ಮರುಹೊಂದಿಸಿ",
            title: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಪತ್ತೆ ಪರಿಶೀಲಕ",
            intro1: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸುವುದು ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆಯಿಂದ ನಿಮ್ಮನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.",
            intro2: "ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳನ್ನು ತಿಳಿಯಲು ಕೆಳಗೆ ಕಾಲ್ಪನಿಕ ಅಥವಾ ವೈಯಕ್ತಿಕವಲ್ಲದ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.",
            privacyTitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಿ",
            privacy1: "ನಿಜವಾದ OTP, ಪಾಸ್‌ವರ್ಡ್, UPI PIN, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು, ಆಧಾರ್ ಸಂಖ್ಯೆ, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇತರ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬೇಡಿ.",
            privacy2: "ಈ ಪರಿಶೀಲಕವು ಸರಳವಾದ ಶೈಕ್ಷಣಿಕ ಪದ ಆಧಾರಿತ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಬಳಸುತ್ತದೆ. ಸಂದೇಶ ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ಇದು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ.",
            checkerTitle: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿ",
            checkerIntro: "ಸಂಭವನೀಯ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳನ್ನು ತಿಳಿಯಲು ಒಂದು ಮಾದರಿ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.",
            enterMessage: "ಮಾದರಿ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ",
            placeholder: "ಉದಾಹರಣೆ: ಅಭಿನಂದನೆಗಳು! ನೀವು ಲಾಟರಿ ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ. ಈ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಅನ್ನು ತಕ್ಷಣ ತೆರೆಯಿರಿ.",
            maxLength: "ಗರಿಷ್ಠ 2000 ಅಕ್ಷರಗಳು. ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ.",
            check: "ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ",
            clear: "ತೆರವುಗೊಳಿಸಿ",
            samplesTitle: "ಈ ಅಭ್ಯಾಸ ಉದಾಹರಣೆಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ",
            samplesIntro: "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳನ್ನು ತಿಳಿಯಲು ಒಂದು ಉದಾಹರಣೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            sample1: "🎁 ನಕಲಿ ಲಾಟರಿ ಸಂದೇಶ",
            sample2: "🏦 ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಎಚ್ಚರಿಕೆ",
            sample3: "⚡ ನಕಲಿ ವಿದ್ಯುತ್ ಎಚ್ಚರಿಕೆ",
            sample4: "📩 ಅನುಮಾನಾಸ್ಪದ ಫಾರ್ವರ್ಡ್ ಸಂದೇಶ",
            resultTitle: "ಸಂದೇಶ ವಿಶ್ಲೇಷಣೆ",
            riskNotChecked: "ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸಿಲ್ಲ",
            warnings: "ಸಂಭವನೀಯ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳು",
            advice: "ಶಿಫಾರಸು ಮಾಡಲಾದ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು",
            disclaimer: "ಇದು ಶೈಕ್ಷಣಿಕ ಮೌಲ್ಯಮಾಪನ ಮಾತ್ರ; ಅಧಿಕೃತ ವಂಚನೆ ತನಿಖೆಯಲ್ಲ.",
            commonTitle: "ಆನ್‌ಲೈನ್ ವಂಚನೆಯ ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳು",
            common1Title: "🎁 ನಿರೀಕ್ಷಿಸದ ಬಹುಮಾನಗಳು",
            common1Text: "ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಯೊಬ್ಬರು ನೀವು ಲಾಟರಿ ಅಥವಾ ಅಮೂಲ್ಯ ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿದರೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.",
            common2Title: "🔐 OTP ಅಥವಾ PIN ಕೇಳುವುದು",
            common2Text: "ನಿಮ್ಮ OTP, UPI PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
            common3Title: "🔗 ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು",
            common3Text: "SMS, ಇಮೇಲ್ ಅಥವಾ ಸಂದೇಶ ಆಪ್‌ಗಳಲ್ಲಿ ಬರುವ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
            common4Title: "⏰ ತುರ್ತು ಬೆದರಿಕೆಗಳು",
            common4Text: "ಖಾತೆಯನ್ನು ತಕ್ಷಣ ನಿರ್ಬಂಧಿಸುವ ಅಥವಾ ಸೇವೆಯನ್ನು ಕಡಿತಗೊಳಿಸುವ ಬೆದರಿಕೆಯ ಸಂದೇಶಗಳು ಅನುಮಾನಾಸ್ಪದವಾಗಿರಬಹುದು.",
            reportTitle: "ಭಾರತದಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧವನ್ನು ಎಲ್ಲಿ ವರದಿ ಮಾಡಬೇಕು",
            reportText: "ಹಣಕಾಸಿನ ಸೈಬರ್ ಅಪರಾಧದ ಅನುಮಾನವಿದ್ದರೆ, ವಿಶ್ವಾಸಾರ್ಹ ವಯಸ್ಕರು ಅಥವಾ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
            financialHelpline: "ಸೈಬರ್ ಹಣಕಾಸು ವಂಚನೆ ಸಹಾಯವಾಣಿ:",
            emergencyHelpline: "ತುರ್ತು ಸಹಾಯವಾಣಿ:",
            portal: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",
            bottomTitle: "ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ.",
            bottomText: "ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯುವುದು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯ ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.",
            backLessons: "ಪಾಠಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
            whatsapp: "WhatsApp ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ ಪ್ರಯತ್ನಿಸಿ",
            footerText: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            footerCopyright: "© 2026 ಡಿಜಿಸಾಥಿ ಡಿಜಿಟಲ್ ಕಲಿಕಾ ಅಕಾಡೆಮಿ.",
            sample1Text: "ಅಭಿನಂದನೆಗಳು! ನೀವು ಲಾಟರಿ ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ. ಬಹುಮಾನ ಪಡೆಯಲು ತಕ್ಷಣ ಶುಲ್ಕ ಪಾವತಿಸಿ.",
            sample2Text: "ತುರ್ತು: ನಿಮ್ಮ ಬ್ಯಾಂಕ್ KYC ಸ್ಥಗಿತಗೊಂಡಿದೆ. ಖಾತೆ ನಿರ್ಬಂಧ ತಪ್ಪಿಸಲು ಈ ಅಪರಿಚಿತ ಲಿಂಕ್ ತೆರೆಯಿರಿ.",
            sample3Text: "ನಿಮ್ಮ ವಿದ್ಯುತ್ ಸಂಪರ್ಕವನ್ನು ಇಂದು ಕಡಿತಗೊಳಿಸಲಾಗುತ್ತದೆ. ಕಡಿತ ತಪ್ಪಿಸಲು ಈ ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯನ್ನು ತಕ್ಷಣ ಸಂಪರ್ಕಿಸಿ.",
            sample4Text: "ಉಚಿತ ಉಡುಗೊರೆ ಪಡೆಯಲು ಈ ಸಂದೇಶವನ್ನು ತಕ್ಷಣ ಹತ್ತು ಜನರಿಗೆ ಕಳುಹಿಸಿ."
        },

        hi: {
            safetyBanner: "अभ्यास वातावरण: असली बैंक PIN, OTP या पासवर्ड कभी दर्ज न करें।",
            home: "होम",
            dashboard: "डैशबोर्ड",
            lessons: "पाठ",
            upi: "UPI अभ्यास",
            scam: "धोखाधड़ी जाँच",
            videos: "वीडियो",
            family: "परिवार",
            language: "भाषा चुनें:",
            highContrast: "हाई कॉन्ट्रास्ट",
            readAloud: "🔊 ज़ोर से पढ़ें",
            stop: "⏹ रोकें",
            voice: "🎤 आवाज़ से नेविगेशन",
            reset: "रीसेट",
            title: "ऑनलाइन धोखाधड़ी पहचान जाँच",
            intro1: "संदिग्ध संदेशों को पहचानना और ऑनलाइन धोखाधड़ी से अपनी सुरक्षा करना सीखें।",
            intro2: "संभावित चेतावनी संकेत समझने के लिए नीचे काल्पनिक या गैर-निजी संदेश डालें।",
            privacyTitle: "अपनी निजी जानकारी सुरक्षित रखें",
            privacy1: "असली OTP, पासवर्ड, UPI PIN, बैंक खाता विवरण, आधार नंबर, फोन नंबर या अन्य निजी जानकारी यहाँ न डालें।",
            privacy2: "यह जाँच सरल शैक्षिक कीवर्ड विश्लेषण का उपयोग करती है। यह संदेश के असली या धोखाधड़ी होने की गारंटी नहीं देती।",
            checkerTitle: "संदिग्ध संदेश की जाँच करें",
            checkerIntro: "संभावित चेतावनी संकेत समझने के लिए एक उदाहरण संदेश दर्ज करें।",
            enterMessage: "उदाहरण संदेश दर्ज करें",
            placeholder: "उदाहरण: बधाई हो! आपने लॉटरी जीती है। इस संदिग्ध लिंक पर तुरंत क्लिक करें।",
            maxLength: "अधिकतम 2000 अक्षर। निजी जानकारी दर्ज न करें।",
            check: "संदेश जाँचें",
            clear: "साफ़ करें",
            samplesTitle: "इन अभ्यास उदाहरणों को आज़माएँ",
            samplesIntro: "आम चेतावनी संकेत समझने के लिए एक उदाहरण चुनें।",
            sample1: "🎁 नकली लॉटरी संदेश",
            sample2: "🏦 नकली बैंक KYC चेतावनी",
            sample3: "⚡ नकली बिजली चेतावनी",
            sample4: "📩 संदिग्ध फॉरवर्ड संदेश",
            resultTitle: "संदेश का विश्लेषण",
            riskNotChecked: "जोखिम की जाँच नहीं हुई",
            warnings: "संभावित चेतावनी संकेत",
            advice: "सुझाए गए सुरक्षा उपाय",
            disclaimer: "यह केवल शैक्षिक आकलन है, सत्यापित धोखाधड़ी जाँच नहीं।",
            commonTitle: "ऑनलाइन धोखाधड़ी के आम चेतावनी संकेत",
            common1Title: "🎁 अप्रत्याशित इनाम",
            common1Text: "जब कोई अनजान व्यक्ति कहे कि आपने लॉटरी या मूल्यवान इनाम जीता है, तो सावधान रहें।",
            common2Title: "🔐 OTP या PIN माँगना",
            common2Text: "अपना OTP, UPI PIN या पासवर्ड किसी के साथ साझा न करें।",
            common3Title: "🔗 अनजान लिंक",
            common3Text: "SMS, ईमेल या मैसेजिंग ऐप से मिले अनजान लिंक न खोलें।",
            common4Title: "⏰ तुरंत कार्रवाई की धमकी",
            common4Text: "खाता तुरंत बंद करने या सेवा काटने की धमकी वाले संदेश संदिग्ध हो सकते हैं।",
            reportTitle: "भारत में साइबर अपराध की रिपोर्ट कहाँ करें",
            reportText: "वित्तीय साइबर अपराध का संदेह हो तो किसी भरोसेमंद वयस्क या परिवार के सदस्य को बताएँ और आधिकारिक सेवा से संपर्क करें।",
            financialHelpline: "साइबर वित्तीय धोखाधड़ी हेल्पलाइन:",
            emergencyHelpline: "आपातकालीन हेल्पलाइन:",
            portal: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",
            bottomTitle: "सतर्क रहें। सुरक्षित रहें।",
            bottomText: "चेतावनी संकेत पहचानना सीखना डिजिटल सुरक्षा की दिशा में एक महत्वपूर्ण कदम है।",
            backLessons: "पाठों पर वापस जाएँ",
            whatsapp: "WhatsApp सुरक्षा अभ्यास आज़माएँ",
            footerText: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            footerCopyright: "© 2026 डिजीसाथी डिजिटल लर्निंग अकादमी।",
            sample1Text: "बधाई हो! आपने लॉटरी का इनाम जीता है। इनाम पाने के लिए तुरंत शुल्क दें।",
            sample2Text: "तत्काल: आपका बैंक KYC निलंबित है। खाता बंद होने से बचाने के लिए इस अनजान लिंक पर क्लिक करें।",
            sample3Text: "आज आपका बिजली कनेक्शन काट दिया जाएगा। इसे रोकने के लिए इस अनजान नंबर पर तुरंत संपर्क करें।",
            sample4Text: "मुफ्त उपहार पाने के लिए यह संदेश तुरंत दस लोगों को भेजें।"
        }
    };

    const selector = document.getElementById("languageSelect");

    function currentLanguage() {
        const lang = window.DigiSaathi?.language ||
            localStorage.getItem("digisaathi_language") ||
            selector?.value ||
            "en";

        return translations[lang] ? lang : "en";
    }

    function setText(element, value) {
        if (element) element.textContent = value;
    }

    function translatePage(language) {
        const t = translations[language] || translations.en;

        document.documentElement.lang = language;

        setText(document.querySelector(".safety-banner"), t.safetyBanner);

        const nav = document.querySelectorAll("#navigation a");
        const navTexts = [t.home, t.dashboard, t.lessons, t.upi, t.scam, t.videos, t.family];

        nav.forEach((link, index) => {
            if (navTexts[index]) link.textContent = navTexts[index];
        });

        setText(document.querySelector(".language-control label"), t.language);
        setText(document.getElementById("contrastToggle"), t.highContrast);
        setText(document.getElementById("readAloud"), t.readAloud);
        setText(document.getElementById("stopReading"), t.stop);
        setText(document.getElementById("voiceNavigation"), t.voice);
        setText(document.getElementById("resetFont"), t.reset);

        const hero = document.querySelector(".page-hero");
        if (hero) {
            setText(hero.querySelector("h1"), t.title);
            const p = hero.querySelectorAll("p");
            setText(p[0], t.intro1);
            setText(p[1], t.intro2);
        }

        const notice = document.querySelector(".safety-notice");
        if (notice) {
            setText(notice.querySelector("h2"), t.privacyTitle);
            const p = notice.querySelectorAll("p");
            setText(p[0], t.privacy1);
            setText(p[1], t.privacy2);
        }

        const checker = document.querySelector(".scam-checker-card");
        if (checker) {
            setText(checker.querySelector("h2"), t.checkerTitle);
            const intro = checker.querySelector(":scope > p");
            setText(intro, t.checkerIntro);

            setText(checker.querySelector('label[for="messageInput"]'), t.enterMessage);

            const textarea = document.getElementById("messageInput");
            if (textarea) textarea.placeholder = t.placeholder;

            setText(checker.querySelector(".small-text"), t.maxLength);
            setText(document.getElementById("checkMessageButton"), t.check);
            setText(document.getElementById("clearMessageButton"), t.clear);

            const sample = checker.querySelector(".sample-messages");
            if (sample) {
                setText(sample.querySelector("h3"), t.samplesTitle);
                setText(sample.querySelector("p"), t.samplesIntro);

                const buttons = sample.querySelectorAll(".sample-message");
                const names = [t.sample1, t.sample2, t.sample3, t.sample4];
                const examples = [t.sample1Text, t.sample2Text, t.sample3Text, t.sample4Text];

                buttons.forEach((button, index) => {
                    if (names[index]) button.textContent = names[index];
                    if (examples[index]) button.dataset.sample = examples[index];
                });
            }
        }

        const result = document.getElementById("scamResult");
        if (result) {
            setText(result.querySelector("h2"), t.resultTitle);
            setText(result.querySelectorAll("h3")[0], t.warnings);
            setText(result.querySelectorAll("h3")[1], t.advice);
            setText(result.querySelector(".small-text"), t.disclaimer);
        }

        const awareness = document.querySelector(".safety-section");
        if (awareness) {
            setText(awareness.querySelector("h2"), t.commonTitle);

            const cards = awareness.querySelectorAll(".learning-card");
            const titles = [t.common1Title, t.common2Title, t.common3Title, t.common4Title];
            const descriptions = [t.common1Text, t.common2Text, t.common3Text, t.common4Text];

            cards.forEach((card, index) => {
                setText(card.querySelector("h3"), titles[index]);
                setText(card.querySelector("p"), descriptions[index]);
            });
        }

        // Reporting notice is the second safety-notice on this page.
        const notices = document.querySelectorAll(".safety-notice");
        const report = notices[1];

        if (report) {
            setText(report.querySelector("h2"), t.reportTitle);
            const p = report.querySelectorAll("p");
            setText(p[0], t.reportText);

            if (p[1]) {
                p[1].innerHTML = `<strong>${t.financialHelpline}</strong> <a href="tel:1930">1930</a>`;
            }

            if (p[2]) {
                p[2].innerHTML = `<strong>${t.emergencyHelpline}</strong> <a href="tel:112">112</a>`;
            }

            const portal = p[3]?.querySelector("a");
            setText(portal, t.portal);
        }

        const cta = document.querySelector(".section-cta");
        if (cta) {
            setText(cta.querySelector("h2"), t.bottomTitle);
            setText(cta.querySelector("p"), t.bottomText);

            const links = cta.querySelectorAll("a");
            setText(links[0], t.backLessons);
            setText(links[1], t.whatsapp);
        }

        const footer = document.querySelector(".main-footer");
        if (footer) {
            const p = footer.querySelectorAll("p");
            setText(p[0], t.footerText);
            setText(p[1], t.footerCopyright);
        }

        document.dispatchEvent(new CustomEvent("digisaathi:pageTranslated", {
            detail: { language }
        }));
    }

    function initialize() {
        if (!selector) return;

        selector.addEventListener("change", () => {
            const language = selector.value;
            if (!translations[language]) return;

            try {
                localStorage.setItem("digisaathi_language", language);
            } catch (error) {
                console.warn("Could not save language preference.");
            }

            if (window.DigiSaathi) {
                window.DigiSaathi.language = language;
            }

            translatePage(language);

            document.dispatchEvent(new CustomEvent("digisaathi:languageChanged", {
                detail: { language }
            }));
        });

        document.addEventListener("digisaathi:languageChanged", event => {
            const language = event.detail?.language || currentLanguage();
            if (translations[language]) {
                translatePage(language);
            }
        });

        translatePage(currentLanguage());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

    window.DigiSaathiScamPageI18n = { translatePage };
})();
