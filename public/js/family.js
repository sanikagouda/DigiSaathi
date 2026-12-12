
(() => {
    "use strict";

    // =========================================
    // DIGISAATHI - TRUSTED FAMILY CONTACTS
    // English, Kannada and Hindi
    // Contacts are stored only in browser storage.
    // =========================================

    const STORAGE_KEY = "digisaathi_family_contacts";
    const LANGUAGE_KEY = "digisaathi_language";
    const MAX_CONTACTS = 20;

    let contacts = [];
    let currentLanguage = "en";

    const elements = {};

    // =========================================
    // TRANSLATIONS
    // =========================================

    const translations = {
        en: {
            safetyTitle: "SIMULATION ENVIRONMENT:",
            safetyText: "Never enter real Bank PINs, OTPs, or Passwords.",

            nav: [
                "Home", "Dashboard", "Lessons", "UPI Simulator",
                "Scam Checker", "WhatsApp Lab", "Videos",
                "Help Assistant", "Family Contacts", "Certificate"
            ],

            accessibility: [
                "Reset", "High Contrast", "🔊 Read Aloud",
                "⏹ Stop", "🎤 Voice Navigation"
            ],

            selectLanguage: "Select Language:",

            heroTitle: "Trusted Family Contacts",
            heroP1: "Stay connected with people you trust. Save family members or trusted contacts who can help you with digital technology.",
            heroP2: "You can view your saved contacts and call them whenever you need assistance.",

            privacyTitle: "Privacy and Permission",

            privacyItems: [
                "Only save contacts with their permission.",
                "Do not save banking passwords, OTPs or PINs.",
                "Contact information is stored in this browser's local storage.",
                "Other people using the same browser profile may be able to access these contacts.",
                "Do not use this feature to store emergency medical or financial secrets."
            ],

            addTitle: "Add Trusted Contact",
            addDescription: "Enter the details of a family member or trusted person.",
            contactName: "Contact Name",
            namePlaceholder: "Enter contact name",
            phone: "Phone Number",
            phonePlaceholder: "Enter phone number",
            relationship: "Relationship",
            selectRelationship: "Select relationship",

            relations: [
                "Family Member", "Parent", "Sibling",
                "Relative", "Friend", "Other Trusted Person"
            ],

            permission: "I confirm that I have permission to save this person's contact details.",
            save: "Save Contact",

            listTitle: "My Trusted Contacts",
            listDescription: "Your saved trusted contacts will appear here.",
            emptyTitle: "No Contacts Added Yet",
            emptyDescription: "Add a trusted person using the form.",

            contactCount: "Total contacts: ",
            relationshipLabel: "Relationship: ",
            phoneLabel: "Phone: ",
            call: "Call Contact",
            delete: "Delete",

            guidanceTitle: "When Should You Contact a Trusted Person?",

            guidanceHeadings: [
                "📱 Technology Help",
                "🚨 Suspicious Messages",
                "💳 Payment Questions",
                "🛡️ Online Safety"
            ],

            guidanceDescriptions: [
                "Contact someone you trust if you need help using a smartphone or a digital application.",
                "Ask a trusted person for guidance when you receive an unexpected prize message or suspicious link.",
                "Ask for help if you do not understand a payment request. Never share your UPI PIN or OTP.",
                "Discuss unfamiliar websites, applications and online requests before taking action."
            ],

            helplineTitle: "Important Helpline Numbers",
            cyberHelpline: "Financial cybercrime helpline:",
            emergencyHelpline: "Emergency helpline:",
            cyberPortal: "National Cyber Crime Reporting Portal",

            ctaTitle: "Keep Learning with DigiSaathi",
            dashboard: "Go to Dashboard",
            certificate: "View Certificate",

            footerTagline: "Learn Digital Skills. Stay Safe. Stay Connected.",
            footerCopyright: "© 2026 DigiSaathi Digital Literacy Academy.",

            saveFailed: "Could not save contact in this browser.",

            errors: {
                nameRequired: "Please enter the contact name.",
                nameLength: "Name must contain between 2 and 50 characters.",
                nameInvalid: "Please enter a valid name.",
                phoneInvalid: "Enter a valid 10-digit Indian mobile number.",
                relationRequired: "Please select the relationship.",
                permissionRequired: "Please confirm that you have permission to save this contact.",
                maximum: "You can save a maximum of 20 trusted contacts.",
                duplicate: "This phone number is already saved.",
                deleteConfirm: "Are you sure you want to delete {name} from your trusted contacts?"
            },

            successAdded: "Trusted family contact added successfully!",
            successDeleted: "Contact deleted successfully."
        },

        kn: {
            safetyTitle: "ಸಿಮ್ಯುಲೇಶನ್ ಪರಿಸರ:",
            safetyText: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.",

            nav: [
                "ಮುಖಪುಟ", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ಪಾಠಗಳು",
                "UPI ಸಿಮ್ಯುಲೇಟರ್", "ಮೋಸ ಪರಿಶೀಲಕ",
                "WhatsApp ಅಭ್ಯಾಸ", "ವೀಡಿಯೊಗಳು",
                "ಸಹಾಯ ಸಹಾಯಕ", "ಕುಟುಂಬ ಸಂಪರ್ಕಗಳು", "ಪ್ರಮಾಣಪತ್ರ"
            ],

            accessibility: [
                "ಮರುಹೊಂದಿಸಿ", "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
                "🔊 ಓದಿ", "⏹ ನಿಲ್ಲಿಸಿ", "🎤 ಧ್ವನಿ ನ್ಯಾವಿಗೇಶನ್"
            ],

            selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",

            heroTitle: "ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬ ಸಂಪರ್ಕಗಳು",
            heroP1: "ನೀವು ನಂಬುವ ಜನರೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ. ಡಿಜಿಟಲ್ ತಂತ್ರಜ್ಞಾನದಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಲ್ಲ ಕುಟುಂಬದವರು ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಗಳ ಸಂಪರ್ಕಗಳನ್ನು ಉಳಿಸಿ.",
            heroP2: "ನೀವು ಉಳಿಸಿದ ಸಂಪರ್ಕಗಳನ್ನು ವೀಕ್ಷಿಸಬಹುದು ಮತ್ತು ಸಹಾಯ ಬೇಕಾದಾಗ ಅವರಿಗೆ ಕರೆ ಮಾಡಬಹುದು.",

            privacyTitle: "ಗೌಪ್ಯತೆ ಮತ್ತು ಅನುಮತಿ",

            privacyItems: [
                "ಅವರ ಅನುಮತಿಯೊಂದಿಗೆ ಮಾತ್ರ ಸಂಪರ್ಕಗಳನ್ನು ಉಳಿಸಿ.",
                "ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, OTP ಅಥವಾ PINಗಳನ್ನು ಉಳಿಸಬೇಡಿ.",
                "ಸಂಪರ್ಕದ ಮಾಹಿತಿಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.",
                "ಅದೇ ಬ್ರೌಸರ್ ಪ್ರೊಫೈಲ್ ಬಳಸುವ ಇತರರು ಈ ಸಂಪರ್ಕಗಳನ್ನು ನೋಡಬಹುದು.",
                "ತುರ್ತು ವೈದ್ಯಕೀಯ ಅಥವಾ ಹಣಕಾಸಿನ ರಹಸ್ಯಗಳನ್ನು ಇಲ್ಲಿ ಉಳಿಸಬೇಡಿ."
            ],

            addTitle: "ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕವನ್ನು ಸೇರಿಸಿ",
            addDescription: "ಕುಟುಂಬದ ಸದಸ್ಯರು ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
            contactName: "ಸಂಪರ್ಕದ ಹೆಸರು",
            namePlaceholder: "ಸಂಪರ್ಕದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
            phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
            phonePlaceholder: "ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
            relationship: "ಸಂಬಂಧ",
            selectRelationship: "ಸಂಬಂಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

            relations: [
                "ಕುಟುಂಬದ ಸದಸ್ಯರು", "ಪೋಷಕರು",
                "ಸಹೋದರ ಅಥವಾ ಸಹೋದರಿ", "ಬಂಧು",
                "ಸ್ನೇಹಿತ", "ಇತರ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿ"
            ],

            permission: "ಈ ವ್ಯಕ್ತಿಯ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಉಳಿಸಲು ನನಗೆ ಅನುಮತಿ ಇದೆ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ.",
            save: "ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಿ",

            listTitle: "ನನ್ನ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳು",
            listDescription: "ನೀವು ಉಳಿಸಿದ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
            emptyTitle: "ಇನ್ನೂ ಯಾವುದೇ ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ",
            emptyDescription: "ಫಾರ್ಮ್ ಬಳಸಿ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯನ್ನು ಸೇರಿಸಿ.",

            contactCount: "ಒಟ್ಟು ಸಂಪರ್ಕಗಳು: ",
            relationshipLabel: "ಸಂಬಂಧ: ",
            phoneLabel: "ದೂರವಾಣಿ: ",
            call: "ಕರೆ ಮಾಡಿ",
            delete: "ಅಳಿಸಿ",

            guidanceTitle: "ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯನ್ನು ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು?",

            guidanceHeadings: [
                "📱 ತಂತ್ರಜ್ಞಾನ ಸಹಾಯ",
                "🚨 ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳು",
                "💳 ಪಾವತಿ ಸಂಬಂಧಿತ ಪ್ರಶ್ನೆಗಳು",
                "🛡️ ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ"
            ],

            guidanceDescriptions: [
                "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಅಥವಾ ಡಿಜಿಟಲ್ ಅಪ್ಲಿಕೇಶನ್ ಬಳಸಲು ಸಹಾಯ ಬೇಕಾದರೆ ನೀವು ನಂಬುವ ವ್ಯಕ್ತಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                "ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನ ಸಂದೇಶ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಬಂದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯಿಂದ ಸಲಹೆ ಪಡೆಯಿರಿ.",
                "ಪಾವತಿ ವಿನಂತಿ ಅರ್ಥವಾಗದಿದ್ದರೆ ಸಹಾಯ ಕೇಳಿ. ನಿಮ್ಮ UPI PIN ಅಥವಾ OTP ಅನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                "ಅಪರಿಚಿತ ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ವಿನಂತಿಗಳ ಬಗ್ಗೆ ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಚರ್ಚಿಸಿ."
            ],

            helplineTitle: "ಪ್ರಮುಖ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು",
            cyberHelpline: "ಹಣಕಾಸು ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ:",
            emergencyHelpline: "ತುರ್ತು ಸಹಾಯವಾಣಿ:",
            cyberPortal: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",

            ctaTitle: "DigiSaathi ಜೊತೆ ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ",
            certificate: "ಪ್ರಮಾಣಪತ್ರ ವೀಕ್ಷಿಸಿ",

            footerTagline: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            footerCopyright: "© 2026 DigiSaathi ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ.",

            saveFailed: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

            errors: {
                nameRequired: "ದಯವಿಟ್ಟು ಸಂಪರ್ಕದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
                nameLength: "ಹೆಸರು 2 ರಿಂದ 50 ಅಕ್ಷರಗಳ ನಡುವೆ ಇರಬೇಕು.",
                nameInvalid: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
                phoneInvalid: "ಮಾನ್ಯವಾದ 10 ಅಂಕಿಗಳ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
                relationRequired: "ದಯವಿಟ್ಟು ಸಂಬಂಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
                permissionRequired: "ಈ ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇದೆ ಎಂದು ದೃಢೀಕರಿಸಿ.",
                maximum: "ಗರಿಷ್ಠ 20 ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸಬಹುದು.",
                duplicate: "ಈ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ಈಗಾಗಲೇ ಉಳಿಸಲಾಗಿದೆ.",
                deleteConfirm: "ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳಿಂದ {name} ಅವರನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿದ್ದೀರಾ?"
            },

            successAdded: "ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬ ಸಂಪರ್ಕವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!",
            successDeleted: "ಸಂಪರ್ಕವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ."
        },

        hi: {
            safetyTitle: "सिमुलेशन वातावरण:",
            safetyText: "कभी भी असली बैंक PIN, OTP या पासवर्ड दर्ज न करें।",

            nav: [
                "होम", "डैशबोर्ड", "पाठ",
                "UPI सिम्युलेटर", "धोखाधड़ी जाँच",
                "WhatsApp अभ्यास", "वीडियो",
                "सहायता सहायक", "परिवार के संपर्क", "प्रमाणपत्र"
            ],

            accessibility: [
                "रीसेट करें", "हाई कॉन्ट्रास्ट",
                "🔊 पढ़कर सुनें", "⏹ रोकें", "🎤 वॉइस नेविगेशन"
            ],

            selectLanguage: "भाषा चुनें:",

            heroTitle: "विश्वसनीय पारिवारिक संपर्क",
            heroP1: "उन लोगों से जुड़े रहें जिन पर आप भरोसा करते हैं। परिवार के सदस्यों या विश्वसनीय लोगों के संपर्क सेव करें जो डिजिटल तकनीक में आपकी मदद कर सकते हैं।",
            heroP2: "आप अपने सेव किए गए संपर्क देख सकते हैं और सहायता की आवश्यकता होने पर उन्हें कॉल कर सकते हैं।",

            privacyTitle: "गोपनीयता और अनुमति",

            privacyItems: [
                "संपर्क केवल उनकी अनुमति से ही सेव करें।",
                "बैंकिंग पासवर्ड, OTP या PIN सेव न करें।",
                "संपर्क जानकारी इस ब्राउज़र के स्थानीय स्टोरेज में सेव होती है।",
                "उसी ब्राउज़र प्रोफ़ाइल का उपयोग करने वाले अन्य लोग इन संपर्कों को देख सकते हैं।",
                "इस सुविधा में आपातकालीन चिकित्सा या वित्तीय गोपनीय जानकारी सेव न करें।"
            ],

            addTitle: "विश्वसनीय संपर्क जोड़ें",
            addDescription: "परिवार के सदस्य या विश्वसनीय व्यक्ति का विवरण दर्ज करें।",
            contactName: "संपर्क का नाम",
            namePlaceholder: "संपर्क का नाम दर्ज करें",
            phone: "फ़ोन नंबर",
            phonePlaceholder: "फ़ोन नंबर दर्ज करें",
            relationship: "रिश्ता",
            selectRelationship: "रिश्ता चुनें",

            relations: [
                "परिवार का सदस्य", "माता-पिता",
                "भाई या बहन", "रिश्तेदार",
                "मित्र", "अन्य विश्वसनीय व्यक्ति"
            ],

            permission: "मैं पुष्टि करता/करती हूँ कि मुझे इस व्यक्ति के संपर्क विवरण सेव करने की अनुमति है।",
            save: "संपर्क सेव करें",

            listTitle: "मेरे विश्वसनीय संपर्क",
            listDescription: "आपके सेव किए गए विश्वसनीय संपर्क यहाँ दिखाई देंगे।",
            emptyTitle: "अभी तक कोई संपर्क नहीं जोड़ा गया",
            emptyDescription: "फ़ॉर्म का उपयोग करके किसी विश्वसनीय व्यक्ति को जोड़ें।",

            contactCount: "कुल संपर्क: ",
            relationshipLabel: "रिश्ता: ",
            phoneLabel: "फ़ोन: ",
            call: "कॉल करें",
            delete: "हटाएँ",

            guidanceTitle: "विश्वसनीय व्यक्ति से कब संपर्क करें?",

            guidanceHeadings: [
                "📱 तकनीकी सहायता",
                "🚨 संदिग्ध संदेश",
                "💳 भुगतान संबंधी प्रश्न",
                "🛡️ ऑनलाइन सुरक्षा"
            ],

            guidanceDescriptions: [
                "स्मार्टफ़ोन या डिजिटल एप्लिकेशन का उपयोग करने में सहायता चाहिए तो किसी विश्वसनीय व्यक्ति से संपर्क करें।",
                "अचानक पुरस्कार का संदेश या संदिग्ध लिंक मिलने पर किसी विश्वसनीय व्यक्ति से सलाह लें।",
                "भुगतान अनुरोध समझ में न आने पर सहायता लें। अपना UPI PIN या OTP कभी साझा न करें।",
                "अपरिचित वेबसाइट, एप्लिकेशन और ऑनलाइन अनुरोधों पर कार्रवाई करने से पहले चर्चा करें।"
            ],

            helplineTitle: "महत्वपूर्ण हेल्पलाइन नंबर",
            cyberHelpline: "वित्तीय साइबर अपराध हेल्पलाइन:",
            emergencyHelpline: "आपातकालीन हेल्पलाइन:",
            cyberPortal: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",

            ctaTitle: "DigiSaathi के साथ सीखना जारी रखें",
            dashboard: "डैशबोर्ड पर जाएँ",
            certificate: "प्रमाणपत्र देखें",

            footerTagline: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            footerCopyright: "© 2026 DigiSaathi डिजिटल साक्षरता अकादमी।",

            saveFailed: "इस ब्राउज़र में संपर्क सेव नहीं किया जा सका।",

            errors: {
                nameRequired: "कृपया संपर्क का नाम दर्ज करें।",
                nameLength: "नाम में 2 से 50 अक्षर होने चाहिए।",
                nameInvalid: "कृपया एक मान्य नाम दर्ज करें।",
                phoneInvalid: "मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
                relationRequired: "कृपया रिश्ता चुनें।",
                permissionRequired: "कृपया पुष्टि करें कि आपको यह संपर्क सेव करने की अनुमति है।",
                maximum: "आप अधिकतम 20 विश्वसनीय संपर्क सेव कर सकते हैं।",
                duplicate: "यह फ़ोन नंबर पहले से सेव है।",
                deleteConfirm: "क्या आप अपने विश्वसनीय संपर्कों से {name} को हटाना चाहते हैं?"
            },

            successAdded: "विश्वसनीय पारिवारिक संपर्क सफलतापूर्वक जोड़ दिया गया!",
            successDeleted: "संपर्क सफलतापूर्वक हटा दिया गया।"
        }
    };

    // =========================================
    // GET HTML ELEMENTS
    // =========================================

    function getElements() {
        [
            "familyContactForm",
            "contactName",
            "contactPhone",
            "contactRelation",
            "contactPermission",
            "saveContactButton",
            "familyMessage",
            "familyContactsList",
            "emptyContacts",
            "contactCount"
        ].forEach(id => {
            elements[id] = document.getElementById(id);
        });
    }

    // =========================================
    // LANGUAGE HELPERS
    // =========================================

    function getLanguage() {
        // Saved language takes priority on page load.
        const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

        const selected =
            savedLanguage ||
            window.DigiSaathi?.language ||
            document.getElementById("languageSelect")?.value ||
            "en";

        return translations[selected] ? selected : "en";
    }

    function t(key) {
        const dictionary = translations[currentLanguage];

        return key.split(".").reduce((value, part) => {
            return value?.[part];
        }, dictionary) || key;
    }

    function setText(selector, value, index = 0) {
        const nodes = document.querySelectorAll(selector);

        if (nodes[index]) {
            nodes[index].textContent = value;
        }
    }

    function setTexts(selector, values) {
        document.querySelectorAll(selector).forEach((node, index) => {
            if (values[index] !== undefined) {
                node.textContent = values[index];
            }
        });
    }

    // =========================================
    // TRANSLATE FAMILY PAGE
    // =========================================

    function translatePage() {
        currentLanguage = getLanguage();

        const dictionary = translations[currentLanguage];

        document.documentElement.lang = currentLanguage;

        document.title = currentLanguage === "kn"
            ? "ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬ ಸಂಪರ್ಕಗಳು - DigiSaathi"
            : currentLanguage === "hi"
                ? "विश्वसनीय पारिवारिक संपर्क - DigiSaathi"
                : "Trusted Family Contacts - DigiSaathi";

        // Safety banner
        const banner = document.querySelector(".safety-banner");

        if (banner) {
            banner.replaceChildren();

            const strong = document.createElement("strong");
            strong.textContent = dictionary.safetyTitle;

            banner.append(
                strong,
                document.createTextNode(" " + dictionary.safetyText)
            );
        }

        // Navigation
        setTexts(".navigation a", dictionary.nav);

        // Accessibility buttons
        setText("#resetFont", dictionary.accessibility[0]);
        setText("#contrastToggle", dictionary.accessibility[1]);
        setText("#readAloud", dictionary.accessibility[2]);
        setText("#stopReading", dictionary.accessibility[3]);
        setText("#voiceNavigation", dictionary.accessibility[4]);

        setText(
            'label[for="languageSelect"]',
            dictionary.selectLanguage
        );

        // Introduction
        setText(".page-hero h1", dictionary.heroTitle);
        setText(".page-hero p", dictionary.heroP1, 0);
        setText(".page-hero p", dictionary.heroP2, 1);

        // Privacy notice
        const notices = document.querySelectorAll(".safety-notice");

        if (notices[0]) {
            const heading = notices[0].querySelector("h2");

            if (heading) {
                heading.textContent = dictionary.privacyTitle;
            }

            setTexts(".safety-notice ul li", dictionary.privacyItems);
        }

        // Add contact form
        setText(".family-card h2", dictionary.addTitle, 0);
        setText(".family-card > p", dictionary.addDescription, 0);

        setText('label[for="contactName"]', dictionary.contactName);
        setText('label[for="contactPhone"]', dictionary.phone);
        setText('label[for="contactRelation"]', dictionary.relationship);

        elements.contactName.placeholder = dictionary.namePlaceholder;
        elements.contactPhone.placeholder = dictionary.phonePlaceholder;

        const relationOptions = elements.contactRelation.options;

        relationOptions[0].textContent = dictionary.selectRelationship;

        dictionary.relations.forEach((relation, index) => {
            if (relationOptions[index + 1]) {
                relationOptions[index + 1].textContent = relation;
            }
        });

        // Permission checkbox: preserve the actual checkbox element.
        const permissionLabel = document.querySelector(".checkbox-label");

        if (permissionLabel) {
            const checkbox = permissionLabel.querySelector("input");

            permissionLabel.replaceChildren();

            if (checkbox) {
                permissionLabel.append(checkbox);
            }

            permissionLabel.append(
                document.createTextNode(" " + dictionary.permission)
            );
        }

        elements.saveContactButton.textContent = dictionary.save;

        // Contact list
        setText(".family-card h2", dictionary.listTitle, 1);
        setText(".family-card > p", dictionary.listDescription, 1);
        setText("#emptyContacts h3", dictionary.emptyTitle);
        setText("#emptyContacts p", dictionary.emptyDescription);

        // Guidance cards
        setText(".safety-section h2", dictionary.guidanceTitle);
        setTexts(".learning-card h3", dictionary.guidanceHeadings);
        setTexts(".learning-card p", dictionary.guidanceDescriptions);

        // Helpline information
        if (notices[1]) {
            const heading = notices[1].querySelector("h2");

            if (heading) {
                heading.textContent = dictionary.helplineTitle;
            }

            const paragraphs = notices[1].querySelectorAll("p");

            if (paragraphs[0] && paragraphs[0].firstChild) {
                paragraphs[0].firstChild.textContent =
                    dictionary.cyberHelpline + " ";
            }

            if (paragraphs[1] && paragraphs[1].firstChild) {
                paragraphs[1].firstChild.textContent =
                    dictionary.emergencyHelpline + " ";
            }

            const portalLink = notices[1].querySelector(
                'a[href="https://cybercrime.gov.in/"]'
            );

            if (portalLink) {
                portalLink.textContent = dictionary.cyberPortal;
            }
        }

        // CTA section
        setText(".section-cta h2", dictionary.ctaTitle);
        setText(".section-cta a", dictionary.dashboard, 0);
        setText(".section-cta a", dictionary.certificate, 1);

        // Footer
        setText(".main-footer p", dictionary.footerTagline, 0);
        setText(".main-footer p", dictionary.footerCopyright, 1);

        // Keep the language selector synchronized.
        const languageSelect = document.getElementById("languageSelect");

        if (languageSelect) {
            languageSelect.value = currentLanguage;
        }

        renderContacts();
    }

    // =========================================
    // SHOW MESSAGE
    // =========================================

    function showMessage(message, type = "info") {
        const box = elements.familyMessage;

        if (!box) return;

        box.textContent = message;
        box.hidden = false;
        box.className = "app-message-area";
        box.dataset.type = type;
        box.setAttribute("role", "status");
    }

    // =========================================
    // LOAD CONTACTS
    // =========================================

    function loadContacts() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            contacts = Array.isArray(saved)
                ? saved.filter(isValidSavedContact).slice(0, MAX_CONTACTS)
                : [];

        } catch (error) {
            console.error("Could not load family contacts:", error);
            contacts = [];
        }

        renderContacts();
    }

    // =========================================
    // VALIDATE SAVED CONTACT
    // =========================================

    function isValidSavedContact(contact) {
        return (
            contact &&
            typeof contact.id === "string" &&
            typeof contact.name === "string" &&
            typeof contact.phone === "string" &&
            typeof contact.relation === "string" &&
            contact.permission === true &&
            /^[6-9][0-9]{9}$/.test(contact.phone)
        );
    }

    // =========================================
    // SAVE CONTACTS
    // =========================================

    function saveContacts() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(contacts)
            );

            return true;

        } catch (error) {
            console.error("Could not save contacts:", error);
            showMessage(t("saveFailed"), "error");
            return false;
        }
    }

    // =========================================
    // VALIDATE NAME
    // =========================================

    function validateName(name) {
        if (!name) {
            return t("errors.nameRequired");
        }

        if (name.length < 2 || name.length > 50) {
            return t("errors.nameLength");
        }

        if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {
            return t("errors.nameInvalid");
        }

        return null;
    }

    // =========================================
    // VALIDATE PHONE NUMBER
    // =========================================

    function validatePhone(phone) {
        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            return t("errors.phoneInvalid");
        }

        return null;
    }

    // =========================================
    // CREATE UNIQUE CONTACT ID
    // =========================================

    function createContactId() {
        return (
            "CONTACT-" +
            Date.now().toString(36) +
            "-" +
            Math.random().toString(36).slice(2, 7)
        );
    }

    // =========================================
    // ADD CONTACT
    // =========================================

    function addContact(event) {
        event.preventDefault();

        const name = elements.contactName.value.trim();
        const phone = elements.contactPhone.value.trim();
        const relation = elements.contactRelation.value;
        const permission = elements.contactPermission.checked;

        const nameError = validateName(name);

        if (nameError) {
            showMessage(nameError, "error");
            elements.contactName.focus();
            return;
        }

        const phoneError = validatePhone(phone);

        if (phoneError) {
            showMessage(phoneError, "error");
            elements.contactPhone.focus();
            return;
        }

        if (!relation) {
            showMessage(t("errors.relationRequired"), "error");
            elements.contactRelation.focus();
            return;
        }

        if (!permission) {
            showMessage(t("errors.permissionRequired"), "error");
            return;
        }

        if (contacts.length >= MAX_CONTACTS) {
            showMessage(t("errors.maximum"), "error");
            return;
        }

        if (contacts.some(contact => contact.phone === phone)) {
            showMessage(t("errors.duplicate"), "error");
            return;
        }

        contacts.push({
            id: createContactId(),
            name,
            phone,
            relation,
            permission: true,
            createdAt: new Date().toISOString()
        });

        if (!saveContacts()) {
            contacts.pop();
            return;
        }

        renderContacts();

        elements.familyContactForm.reset();

        showMessage(t("successAdded"), "success");
    }

    // =========================================
    // TRANSLATE RELATIONSHIP VALUE
    // =========================================

    function translateRelation(relation) {
        const englishRelations = [
            "Family Member",
            "Parent",
            "Sibling",
            "Relative",
            "Friend",
            "Other"
        ];

        const index = englishRelations.indexOf(relation);

        if (index === -1) {
            return relation;
        }

        return translations[currentLanguage].relations[index];
    }

    // =========================================
    // UPDATE CONTACT COUNT
    // =========================================

    function updateContactCount() {
        elements.contactCount.textContent =
            t("contactCount") + contacts.length;
    }

    // =========================================
    // RENDER CONTACTS
    // =========================================

    function renderContacts() {
        if (!elements.familyContactsList) return;

        const container = elements.familyContactsList;

        container.replaceChildren();

        updateContactCount();

        if (contacts.length === 0) {
            elements.emptyContacts.hidden = false;
            container.appendChild(elements.emptyContacts);
            return;
        }

        elements.emptyContacts.hidden = true;

        contacts.forEach(contact => {
            const card = document.createElement("article");
            card.className = "family-contact-card";

            const details = document.createElement("div");
            details.className = "family-contact-details";

            const name = document.createElement("h3");
            name.textContent = contact.name;

            const relation = document.createElement("p");
            relation.textContent =
                t("relationshipLabel") + translateRelation(contact.relation);

            const phone = document.createElement("p");
            phone.textContent = t("phoneLabel") + contact.phone;

            details.append(name, relation, phone);

            const callButton = document.createElement("a");
            callButton.className = "btn btn-primary";
            callButton.href = "tel:" + contact.phone;
            callButton.textContent = t("call");
            callButton.setAttribute(
                "aria-label",
                t("call") + " " + contact.name
            );

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "btn btn-secondary";
            deleteButton.textContent = t("delete");

            deleteButton.addEventListener("click", () => {
                deleteContact(contact.id);
            });

            const actions = document.createElement("div");
            actions.className = "family-contact-actions";
            actions.append(callButton, deleteButton);

            card.append(details, actions);
            container.appendChild(card);
        });
    }

    // =========================================
    // DELETE CONTACT
    // =========================================

    function deleteContact(id) {
        const contact = contacts.find(item => item.id === id);

        if (!contact) return;

        const confirmationMessage =
            t("errors.deleteConfirm").replace("{name}", contact.name);

        if (!window.confirm(confirmationMessage)) return;

        const previousContacts = [...contacts];

        contacts = contacts.filter(item => item.id !== id);

        if (!saveContacts()) {
            contacts = previousContacts;
            renderContacts();
            return;
        }

        renderContacts();

        showMessage(t("successDeleted"), "success");
    }

    // =========================================
    // CHANGE LANGUAGE
    // =========================================

    function changeLanguage(language) {
        const selected = translations[language] ? language : "en";

        currentLanguage = selected;

        localStorage.setItem(LANGUAGE_KEY, selected);

        translatePage();
    }

    // =========================================
    // EVENT LISTENERS
    // =========================================

    function setupEventListeners() {
        elements.familyContactForm.addEventListener(
            "submit",
            addContact
        );

        elements.contactPhone.addEventListener("input", () => {
            elements.contactPhone.value =
                elements.contactPhone.value
                    .replace(/\D/g, "")
                    .slice(0, 10);
        });

        const languageSelect = document.getElementById("languageSelect");

        if (languageSelect) {
            languageSelect.addEventListener("change", () => {
                changeLanguage(languageSelect.value);
            });
        }

        // Changes from another browser tab.
        window.addEventListener("storage", event => {
            if (event.key === LANGUAGE_KEY) {
                currentLanguage = getLanguage();
                translatePage();
            }
        });

        // Support app.js language events on window.
        window.addEventListener("languageChanged", () => {
            currentLanguage = getLanguage();
            translatePage();
        });

        // Support app.js language events on document.
        document.addEventListener("languageChanged", () => {
            currentLanguage = getLanguage();
            translatePage();
        });

        // Support DigiSaathi's custom language event.
        document.addEventListener("digisaathi:languageChanged", () => {
            currentLanguage = getLanguage();
            translatePage();
        });

        window.addEventListener("digisaathi:languageChanged", () => {
            currentLanguage = getLanguage();
            translatePage();
        });
    }

    // =========================================
    // INITIALIZE
    // =========================================

    function initializeFamilyContacts() {
        getElements();

        const missing = Object.entries(elements)
            .filter(([, element]) => !element)
            .map(([id]) => id);

        if (missing.length > 0) {
            console.error(
                "Family page is missing these HTML elements:",
                missing
            );
            return;
        }

        elements.familyMessage.hidden = true;

        currentLanguage = getLanguage();

        loadContacts();
        translatePage();
        setupEventListeners();
    }

    document.addEventListener(
        "DOMContentLoaded",
        initializeFamilyContacts
    );

    // Public methods
    window.DigiSaathiFamily = {
        getContacts: () => [...contacts],
        renderContacts,
        translatePage,
        changeLanguage
    };

})();
