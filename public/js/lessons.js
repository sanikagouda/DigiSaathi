
(() => {
    "use strict";

    const TOTAL_LESSONS = 12;
    const PASS_MARK = 2;
    const POINTS_PER_LESSON = 10;

    const lessons = [
        {
            id: 1,
            title: {
                en: "Smartphone Basics",
                kn: "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲಭೂತಗಳು",
                hi: "स्मार्टफोन की मूल बातें"
            },
            description: {
                en: "Learn the basic functions of a smartphone.",
                kn: "ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ನ ಮೂಲ ಕಾರ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ.",
                hi: "स्मार्टफोन के बुनियादी कार्य सीखें।"
            },
            objectives: {
                en: [
                    "Understand the home screen.",
                    "Learn how to open applications.",
                    "Understand Wi-Fi and mobile data."
                ],
                kn: [
                    "ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
                    "ಅಪ್ಲಿಕೇಶನ್ ತೆರೆಯಲು ಕಲಿಯಿರಿ.",
                    "Wi-Fi ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ ತಿಳಿಯಿರಿ."
                ],
                hi: [
                    "होम स्क्रीन को समझें।",
                    "ऐप खोलना सीखें।",
                    "Wi-Fi और मोबाइल डेटा समझें।"
                ]
            },
            body: {
                en: [
                    {
                        heading: "1. What is a smartphone?",
                        text: "A smartphone is a mobile device that allows us to make calls, send messages, browse the internet, take photographs and use applications."
                    },
                    {
                        heading: "2. Home screen",
                        text: "The home screen is the main screen of your phone. It displays application icons, clock, notifications and other shortcuts."
                    },
                    {
                        heading: "3. Applications",
                        text: "Applications are programs that help us perform different activities. Examples include Phone, Camera, WhatsApp and Maps."
                    },
                    {
                        heading: "4. Internet connection",
                        text: "Wi-Fi and mobile data allow your phone to connect to the internet. Use trusted networks whenever possible."
                    }
                ],
                kn: [
                    {
                        heading: "1. ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಎಂದರೇನು?",
                        text: "ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಕರೆ ಮಾಡಲು, ಸಂದೇಶ ಕಳುಹಿಸಲು, ಇಂಟರ್ನೆಟ್ ಬಳಸಲು ಮತ್ತು ಫೋಟೋ ತೆಗೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."
                    },
                    {
                        heading: "2. ಹೋಮ್ ಸ್ಕ್ರೀನ್",
                        text: "ಹೋಮ್ ಸ್ಕ್ರೀನ್ ನಿಮ್ಮ ಫೋನ್‌ನ ಮುಖ್ಯ ಪರದೆಯಾಗಿದೆ."
                    },
                    {
                        heading: "3. ಅಪ್ಲಿಕೇಶನ್‌ಗಳು",
                        text: "ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ವಿವಿಧ ಕೆಲಸಗಳನ್ನು ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."
                    },
                    {
                        heading: "4. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ",
                        text: "Wi-Fi ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ ಇಂಟರ್ನೆಟ್ ಬಳಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ."
                    }
                ],
                hi: [
                    {
                        heading: "1. स्मार्टफोन क्या है?",
                        text: "स्मार्टफोन से कॉल, संदेश, इंटरनेट और फोटो जैसी सुविधाएँ मिलती हैं।"
                    },
                    {
                        heading: "2. होम स्क्रीन",
                        text: "होम स्क्रीन आपके फोन की मुख्य स्क्रीन होती है।"
                    },
                    {
                        heading: "3. ऐप्लिकेशन",
                        text: "ऐप्लिकेशन अलग-अलग काम करने में मदद करते हैं।"
                    },
                    {
                        heading: "4. इंटरनेट कनेक्शन",
                        text: "Wi-Fi और मोबाइल डेटा इंटरनेट से जुड़ने में मदद करते हैं।"
                    }
                ]
            },
            keyPoints: {
                en: [
                    "Keep your phone updated.",
                    "Download apps only from trusted app stores.",
                    "Use a screen lock.",
                    "Avoid unknown links."
                ],
                kn: [
                    "ಫೋನ್ ಅನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.",
                    "ವಿಶ್ವಾಸಾರ್ಹ ಆಪ್ ಸ್ಟೋರ್‌ನಿಂದ ಮಾತ್ರ ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
                    "ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಬಳಸಿ.",
                    "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ."
                ],
                hi: [
                    "फोन को अपडेट रखें।",
                    "विश्वसनीय स्टोर से ही ऐप डाउनलोड करें।",
                    "स्क्रीन लॉक का उपयोग करें।",
                    "अनजान लिंक न खोलें।"
                ]
            },
            example: {
                en: "To make a phone call, open the Phone application, select a contact and tap the call button.",
                kn: "ಕರೆ ಮಾಡಲು Phone ಆಪ್ ತೆರೆಯಿರಿ, ಸಂಪರ್ಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಕರೆ ಬಟನ್ ಒತ್ತಿರಿ.",
                hi: "कॉल करने के लिए Phone ऐप खोलें, संपर्क चुनें और कॉल बटन दबाएँ।"
            },
            questions: [
                {
                    question: {
                        en: "What is the home screen?",
                        kn: "ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಎಂದರೇನು?",
                        hi: "होम स्क्रीन क्या है?"
                    },
                    options: {
                        en: ["Main phone screen", "Battery", "Charger"],
                        kn: ["ಮುಖ್ಯ ಫೋನ್ ಪರದೆ", "ಬ್ಯಾಟರಿ", "ಚಾರ್ಜರ್"],
                        hi: ["फोन की मुख्य स्क्रीन", "बैटरी", "चार्जर"]
                    },
                    answer: 0
                },
                {
                    question: {
                        en: "Which application is used for taking photographs?",
                        kn: "ಫೋಟೋ ತೆಗೆಯಲು ಯಾವ ಆಪ್ ಬಳಸಲಾಗುತ್ತದೆ?",
                        hi: "फोटो लेने के लिए कौन सा ऐप उपयोग होता है?"
                    },
                    options: {
                        en: ["Calculator", "Camera", "Clock"],
                        kn: ["ಕ್ಯಾಲ್ಕುಲೇಟರ್", "ಕ್ಯಾಮೆರಾ", "ಗಡಿಯಾರ"],
                        hi: ["कैलकुलेटर", "कैमरा", "घड़ी"]
                    },
                    answer: 1
                },
                {
                    question: {
                        en: "What should you use to protect your phone?",
                        kn: "ಫೋನ್ ರಕ್ಷಿಸಲು ಏನು ಬಳಸಬೇಕು?",
                        hi: "फोन की सुरक्षा के लिए क्या उपयोग करना चाहिए?"
                    },
                    options: {
                        en: ["Screen lock", "Unknown links", "Weak passwords"],
                        kn: ["ಸ್ಕ್ರೀನ್ ಲಾಕ್", "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು", "ದುರ್ಬಲ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು"],
                        hi: ["स्क्रीन लॉक", "अनजान लिंक", "कमजोर पासवर्ड"]
                    },
                    answer: 0
                }
            ]
        },

        {
            id: 2,
            title: {
                en: "UPI Safety",
                kn: "UPI ಸುರಕ್ಷತೆ",
                hi: "UPI सुरक्षा"
            },
            description: {
                en: "Learn how to use digital payments safely.",
                kn: "ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸುವುದನ್ನು ಕಲಿಯಿರಿ.",
                hi: "डिजिटल भुगतान सुरक्षित रूप से करना सीखें।"
            },
            objectives: {
                en: [
                    "Understand UPI payments.",
                    "Learn the purpose of a UPI PIN.",
                    "Recognize payment scams."
                ],
                kn: [
                    "UPI ಪಾವತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
                    "UPI PIN ಉದ್ದೇಶ ತಿಳಿಯಿರಿ.",
                    "ಪಾವತಿ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ."
                ],
                hi: [
                    "UPI भुगतान समझें।",
                    "UPI PIN का उद्देश्य जानें।",
                    "भुगतान धोखाधड़ी पहचानें।"
                ]
            },
            body: {
                en: [
                    {
                        heading: "1. What is UPI?",
                        text: "UPI is a digital payment system in India that allows people to transfer money between bank accounts using supported applications."
                    },
                    {
                        heading: "2. UPI PIN",
                        text: "A UPI PIN is a confidential security code used to authorize certain payments. Never share it with anyone."
                    },
                    {
                        heading: "3. Receiving money",
                        text: "You do not need to enter your UPI PIN just to receive money. Be careful if someone asks you to enter a PIN to receive a payment."
                    },
                    {
                        heading: "4. Check before paying",
                        text: "Always check the recipient name and amount before confirming a payment."
                    }
                ],
                kn: [
                    {
                        heading: "1. UPI ಎಂದರೇನು?",
                        text: "UPI ಭಾರತದಲ್ಲಿ ಬಳಸುವ ಡಿಜಿಟಲ್ ಪಾವತಿ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ."
                    },
                    {
                        heading: "2. UPI PIN",
                        text: "UPI PIN ರಹಸ್ಯವಾಗಿರಬೇಕು. ಅದನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
                    },
                    {
                        heading: "3. ಹಣ ಸ್ವೀಕರಿಸುವುದು",
                        text: "ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ನಮೂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲ."
                    },
                    {
                        heading: "4. ಪಾವತಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ",
                        text: "ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ."
                    }
                ],
                hi: [
                    {
                        heading: "1. UPI क्या है?",
                        text: "UPI भारत की एक डिजिटल भुगतान प्रणाली है।"
                    },
                    {
                        heading: "2. UPI PIN",
                        text: "UPI PIN गोपनीय रखें और किसी के साथ साझा न करें।"
                    },
                    {
                        heading: "3. पैसे प्राप्त करना",
                        text: "पैसे प्राप्त करने के लिए UPI PIN डालने की आवश्यकता नहीं होती।"
                    },
                    {
                        heading: "4. भुगतान से पहले जाँचें",
                        text: "भुगतान से पहले प्राप्तकर्ता का नाम और राशि जाँचें।"
                    }
                ]
            },
            keyPoints: {
                en: [
                    "Never share your UPI PIN.",
                    "Never share OTPs.",
                    "Receiving money does not require your PIN.",
                    "Check the recipient before paying."
                ],
                kn: [
                    "UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                    "OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
                    "ಹಣ ಸ್ವೀಕರಿಸಲು PIN ಅಗತ್ಯವಿಲ್ಲ.",
                    "ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರನ್ನು ಪರಿಶೀಲಿಸಿ."
                ],
                hi: [
                    "UPI PIN साझा न करें।",
                    "OTP साझा न करें।",
                    "पैसे प्राप्त करने के लिए PIN की जरूरत नहीं।",
                    "भुगतान से पहले प्राप्तकर्ता जाँचें।"
                ]
            },
            example: {
                en: "If a stranger says you must enter your UPI PIN to receive a prize, stop. This is a warning sign of fraud.",
                kn: "ಬಹುಮಾನ ಪಡೆಯಲು UPI PIN ನಮೂದಿಸಬೇಕು ಎಂದು ಅಪರಿಚಿತರು ಹೇಳಿದರೆ ನಿಲ್ಲಿಸಿ. ಇದು ವಂಚನೆಯ ಸೂಚನೆಯಾಗಿರಬಹುದು.",
                hi: "यदि कोई अनजान व्यक्ति पुरस्कार पाने के लिए UPI PIN डालने को कहे, तो रुकें। यह धोखाधड़ी का संकेत हो सकता है।"
            },
            questions: [
                {
                    question: {
                        en: "Should you share your UPI PIN?",
                        kn: "ನಿಮ್ಮ UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಕೇ?",
                        hi: "क्या आपको अपना UPI PIN साझा करना चाहिए?"
                    },
                    options: {
                        en: ["Yes", "No", "Only with strangers"],
                        kn: ["ಹೌದು", "ಇಲ್ಲ", "ಅಪರಿಚಿತರೊಂದಿಗೆ ಮಾತ್ರ"],
                        hi: ["हाँ", "नहीं", "केवल अजनबियों के साथ"]
                    },
                    answer: 1
                },
                {
                    question: {
                        en: "Is a UPI PIN required to receive money?",
                        kn: "ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ಬೇಕೇ?",
                        hi: "क्या पैसे प्राप्त करने के लिए UPI PIN जरूरी है?"
                    },
                    options: {
                        en: ["Yes", "No", "Always"],
                        kn: ["ಹೌದು", "ಇಲ್ಲ", "ಯಾವಾಗಲೂ"],
                        hi: ["हाँ", "नहीं", "हमेशा"]
                    },
                    answer: 1
                },
                {
                    question: {
                        en: "What should you check before paying?",
                        kn: "ಪಾವತಿಸುವ ಮೊದಲು ಏನು ಪರಿಶೀಲಿಸಬೇಕು?",
                        hi: "भुगतान से पहले क्या जाँचना चाहिए?"
                    },
                    options: {
                        en: ["Recipient and amount", "Weather", "Wallpaper"],
                        kn: ["ಸ್ವೀಕರಿಸುವವರು ಮತ್ತು ಮೊತ್ತ", "ಹವಾಮಾನ", "ವಾಲ್‌ಪೇಪರ್"],
                        hi: ["प्राप्तकर्ता और राशि", "मौसम", "वॉलपेपर"]
                    },
                    answer: 0
                }
            ]
        }
    ];

    const additionalLessons = [
        {
            en: ["Scam Detection", "Learn to recognize suspicious calls, messages and offers."],
            kn: ["ವಂಚನೆ ಪತ್ತೆ", "ಸಂದೇಹಾಸ್ಪದ ಕರೆಗಳು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸಿ."],
            hi: ["धोखाधड़ी पहचानना", "संदिग्ध कॉल और संदेश पहचानना सीखें।"]
        },
        {
            en: ["Phishing Links and Fake SMS", "Understand how harmful links and fake messages work."],
            kn: ["ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ನಕಲಿ SMS", "ಹಾನಿಕಾರಕ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ನಕಲಿ ಸಂದೇಶಗಳನ್ನು ತಿಳಿಯಿರಿ."],
            hi: ["फिशिंग लिंक और नकली SMS", "हानिकारक लिंक और नकली संदेश समझें।"]
        },
        {
            en: ["Fake WhatsApp News", "Learn to verify forwarded messages and news."],
            kn: ["ನಕಲಿ WhatsApp ಸುದ್ದಿ", "ಫಾರ್ವರ್ಡ್ ಸಂದೇಶಗಳು ಮತ್ತು ಸುದ್ದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."],
            hi: ["नकली WhatsApp समाचार", "फॉरवर्ड संदेश और खबरों की जाँच करें।"]
        },
        {
            en: ["Passwords and Phone Security", "Create strong passwords and protect your device."],
            kn: ["ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಮತ್ತು ಫೋನ್ ಸುರಕ್ಷತೆ", "ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ ಮತ್ತು ಫೋನ್ ರಕ್ಷಿಸಿ."],
            hi: ["पासवर्ड और फोन सुरक्षा", "मजबूत पासवर्ड बनाएँ और फोन सुरक्षित रखें।"]
        },
        {
            en: ["Government Digital Services", "Understand Aadhaar, DigiLocker and government portals safely."],
            kn: ["ಸರ್ಕಾರಿ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು", "ಆಧಾರ್, DigiLocker ಮತ್ತು ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ತಿಳಿಯಿರಿ."],
            hi: ["सरकारी डिजिटल सेवाएँ", "आधार, DigiLocker और सरकारी पोर्टल सुरक्षित रूप से समझें।"]
        },
        {
            en: ["Digital Assistants and Voice Search", "Learn to use voice search and digital assistants."],
            kn: ["ಡಿಜಿಟಲ್ ಸಹಾಯಕರು ಮತ್ತು ಧ್ವನಿ ಹುಡುಕಾಟ", "ಧ್ವನಿ ಹುಡುಕಾಟ ಮತ್ತು ಡಿಜಿಟಲ್ ಸಹಾಯಕರನ್ನು ಬಳಸಿ."],
            hi: ["डिजिटल सहायक और वॉइस सर्च", "वॉइस सर्च और डिजिटल सहायकों का उपयोग सीखें।"]
        },
        {
            en: ["Online Banking and ATM Safety", "Understand safe banking and ATM habits."],
            kn: ["ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ATM ಸುರಕ್ಷತೆ", "ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ATM ಅಭ್ಯಾಸಗಳನ್ನು ತಿಳಿಯಿರಿ."],
            hi: ["ऑनलाइन बैंकिंग और ATM सुरक्षा", "सुरक्षित बैंकिंग और ATM आदतें समझें।"]
        },
        {
            en: ["Online Doctor Consultation", "Learn about online healthcare services and privacy."],
            kn: ["ಆನ್‌ಲೈನ್ ವೈದ್ಯರ ಸಮಾಲೋಚನೆ", "ಆನ್‌ಲೈನ್ ಆರೋಗ್ಯ ಸೇವೆಗಳು ಮತ್ತು ಗೌಪ್ಯತೆ ತಿಳಿಯಿರಿ."],
            hi: ["ऑनलाइन डॉक्टर परामर्श", "ऑनलाइन स्वास्थ्य सेवाएँ और गोपनीयता समझें।"]
        },
        {
            en: ["WhatsApp Privacy", "Manage privacy and safety settings on WhatsApp."],
            kn: ["WhatsApp ಗೌಪ್ಯತೆ", "WhatsApp ಗೌಪ್ಯತೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ."],
            hi: ["WhatsApp गोपनीयता", "WhatsApp की गोपनीयता और सुरक्षा सेटिंग्स समझें।"]
        },
        {
            en: ["Digital Safety Recap", "Review safe online habits and reporting options."],
            kn: ["ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಪುನರವಲೋಕನ", "ಸುರಕ್ಷಿತ ಆನ್‌ಲೈನ್ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ದೂರು ಆಯ್ಕೆಗಳನ್ನು ತಿಳಿಯಿರಿ."],
            hi: ["डिजिटल सुरक्षा दोहराव", "सुरक्षित ऑनलाइन आदतें और शिकायत विकल्प दोहराएँ।"]
        }
    ];

    const lessonQuizQuestions = {
    "3": [
        {
            "question": {
                "en": "What should you do if a caller claiming to be from a bank asks for your OTP?",
                "kn": "ಬ್ಯಾಂಕ್‌ನಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ ಎನ್ನುವವರು OTP ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "बैंक से होने का दावा करने वाला व्यक्ति OTP माँगे तो क्या करें?"
            },
            "options": {
                "en": [
                    "End the call and never share the OTP",
                    "Read the OTP aloud",
                    "Send it in a message"
                ],
                "kn": [
                    "ಕರೆ ಕಡಿತಗೊಳಿಸಿ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ",
                    "OTP ಅನ್ನು ಓದಿ ಹೇಳಿ",
                    "ಸಂದೇಶದಲ್ಲಿ ಕಳುಹಿಸಿ"
                ],
                "hi": [
                    "कॉल समाप्त करें और OTP साझा न करें",
                    "OTP बोलकर बताएँ",
                    "मैसेज में भेजें"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "A job offer asks you to pay a registration fee before getting work. What is safest?",
                "kn": "ಕೆಲಸ ನೀಡುವ ಮೊದಲು ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳಿದರೆ ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?",
                "hi": "नौकरी देने से पहले पंजीकरण शुल्क माँगा जाए तो सुरक्षित कदम क्या है?"
            },
            "options": {
                "en": [
                    "Pay immediately",
                    "Verify the company and offer independently",
                    "Share bank details"
                ],
                "kn": [
                    "ತಕ್ಷಣ ಹಣ ಪಾವತಿಸಿ",
                    "ಕಂಪನಿ ಮತ್ತು ಉದ್ಯೋಗದ ಆಫರ್ ಅನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ",
                    "ಬ್ಯಾಂಕ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಿ"
                ],
                "hi": [
                    "तुरंत भुगतान करें",
                    "कंपनी और ऑफर की स्वतंत्र रूप से जाँच करें",
                    "बैंक विवरण साझा करें"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "Where should you find a customer-care number?",
                "kn": "ಗ್ರಾಹಕ ಸೇವೆಯ ಸಂಖ್ಯೆಯನ್ನು ಎಲ್ಲಿಂದ ಪಡೆಯಬೇಕು?",
                "hi": "ग्राहक सेवा का नंबर कहाँ से लेना चाहिए?"
            },
            "options": {
                "en": [
                    "In a random message",
                    "On the official website or app",
                    "In an unknown social-media comment"
                ],
                "kn": [
                    "ಯಾದೃಚ್ಛಿಕ ಸಂದೇಶದಿಂದ",
                    "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆಪ್‌ನಿಂದ",
                    "ಅಪರಿಚಿತ ಸಾಮಾಜಿಕ ಜಾಲತಾಣದ ಕಾಮೆಂಟ್‌ನಿಂದ"
                ],
                "hi": [
                    "किसी अनजान संदेश से",
                    "आधिकारिक वेबसाइट या ऐप से",
                    "अनजान सोशल मीडिया टिप्पणी से"
                ]
            },
            "answer": 1
        }
    ],
    "4": [
        {
            "question": {
                "en": "An SMS says your bank account will be blocked and asks you to click a link. What should you do?",
                "kn": "ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿರ್ಬಂಧಿಸಲಾಗುತ್ತದೆ ಎಂದು SMS ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲು ಹೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "SMS में बैंक खाता बंद होने की बात कहकर लिंक पर क्लिक करने को कहा जाए तो क्या करें?"
            },
            "options": {
                "en": [
                    "Click quickly",
                    "Do not click; check with the bank using official contact details",
                    "Forward it to friends"
                ],
                "kn": [
                    "ತಕ್ಷಣ ಕ್ಲಿಕ್ ಮಾಡಿ",
                    "ಕ್ಲಿಕ್ ಮಾಡದೆ ಅಧಿಕೃತ ಸಂಪರ್ಕದ ಮೂಲಕ ಬ್ಯಾಂಕ್‌ನೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ",
                    "ಸ್ನೇಹಿತರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ"
                ],
                "hi": [
                    "तुरंत क्लिक करें",
                    "क्लिक न करें; आधिकारिक संपर्क से बैंक से जाँचें",
                    "दोस्तों को भेजें"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What is a common warning sign of a phishing link?",
                "kn": "ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ನ ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆ ಯಾವುದು?",
                "hi": "फ़िशिंग लिंक का सामान्य चेतावनी संकेत क्या है?"
            },
            "options": {
                "en": [
                    "A misspelled or unfamiliar web address",
                    "A website you typed yourself",
                    "A saved bookmark"
                ],
                "kn": [
                    "ತಪ್ಪು ಅಕ್ಷರಗಳಿರುವ ಅಥವಾ ಅಪರಿಚಿತ ವೆಬ್ ವಿಳಾಸ",
                    "ನೀವೇ ನಮೂದಿಸಿದ ವೆಬ್‌ಸೈಟ್",
                    "ಉಳಿಸಿದ ಬುಕ್‌ಮಾರ್ಕ್"
                ],
                "hi": [
                    "गलत वर्तनी वाला या अनजान वेब पता",
                    "आपके द्वारा टाइप की गई वेबसाइट",
                    "सहेजा हुआ बुकमार्क"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "A suspicious page asks for your password. What is safest?",
                "kn": "ಅನುಮಾನಾಸ್ಪದ ಪುಟ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಿದರೆ ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?",
                "hi": "संदिग्ध पेज पासवर्ड माँगे तो सुरक्षित कदम क्या है?"
            },
            "options": {
                "en": [
                    "Enter it",
                    "Close the page and verify the website",
                    "Use the same password everywhere"
                ],
                "kn": [
                    "ನಮೂದಿಸಿ",
                    "ಪುಟ ಮುಚ್ಚಿ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ",
                    "ಎಲ್ಲೆಡೆ ಒಂದೇ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ"
                ],
                "hi": [
                    "पासवर्ड डालें",
                    "पेज बंद करें और वेबसाइट जाँचें",
                    "हर जगह एक ही पासवर्ड रखें"
                ]
            },
            "answer": 1
        }
    ],
    "5": [
        {
            "question": {
                "en": "What should you do before forwarding a news message?",
                "kn": "ಸುದ್ದಿ ಸಂದೇಶವನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡುವ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?",
                "hi": "समाचार संदेश आगे भेजने से पहले क्या करना चाहिए?"
            },
            "options": {
                "en": [
                    "Check it with reliable sources",
                    "Forward it immediately",
                    "Trust the number of forwards"
                ],
                "kn": [
                    "ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲಗಳಿಂದ ಪರಿಶೀಲಿಸಿ",
                    "ತಕ್ಷಣ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
                    "ಎಷ್ಟು ಬಾರಿ ಫಾರ್ವರ್ಡ್ ಆಗಿದೆ ಎಂದು ನಂಬಿ"
                ],
                "hi": [
                    "विश्वसनीय स्रोतों से जाँचें",
                    "तुरंत भेजें",
                    "फॉरवर्ड की संख्या पर भरोसा करें"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "An old photo is shared as if it happened today. What should you check?",
                "kn": "ಹಳೆಯ ಫೋಟೋವನ್ನು ಇಂದಿನ ಘಟನೆ ಎಂದು ಹಂಚಿದರೆ ಏನು ಪರಿಶೀಲಿಸಬೇಕು?",
                "hi": "पुरानी तस्वीर को आज की घटना बताकर साझा किया जाए तो क्या जाँचें?"
            },
            "options": {
                "en": [
                    "Its original date and context",
                    "Only the caption",
                    "How emotional it looks"
                ],
                "kn": [
                    "ಅದರ ಮೂಲ ದಿನಾಂಕ ಮತ್ತು ಸಂದರ್ಭ",
                    "ಕೇವಲ ಶೀರ್ಷಿಕೆ",
                    "ಅದು ಎಷ್ಟು ಭಾವನಾತ್ಮಕವಾಗಿದೆ"
                ],
                "hi": [
                    "उसकी मूल तारीख और संदर्भ",
                    "केवल कैप्शन",
                    "वह कितनी भावुक लगती है"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "If a forwarded claim cannot be verified, what should you do?",
                "kn": "ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "फॉरवर्ड किए गए दावे की पुष्टि न हो सके तो क्या करें?"
            },
            "options": {
                "en": [
                    "Share it anyway",
                    "Avoid forwarding it",
                    "Add your own guess"
                ],
                "kn": [
                    "ಆದರೂ ಹಂಚಿಕೊಳ್ಳಿ",
                    "ಅದನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ",
                    "ನಿಮ್ಮ ಊಹೆಯನ್ನು ಸೇರಿಸಿ"
                ],
                "hi": [
                    "फिर भी साझा करें",
                    "उसे आगे न भेजें",
                    "अपना अनुमान जोड़ें"
                ]
            },
            "answer": 1
        }
    ],
    "6": [
        {
            "question": {
                "en": "Why should you review app permissions?",
                "kn": "ಆಪ್ ಅನುಮತಿಗಳನ್ನು ಏಕೆ ಪರಿಶೀಲಿಸಬೇಕು?",
                "hi": "ऐप की अनुमतियाँ क्यों जाँचनी चाहिए?"
            },
            "options": {
                "en": [
                    "To limit access to information an app does not need",
                    "To make every app access everything",
                    "It is never useful"
                ],
                "kn": [
                    "ಆಪ್‌ಗೆ ಅಗತ್ಯವಿಲ್ಲದ ಮಾಹಿತಿಗೆ ಪ್ರವೇಶವನ್ನು ಕಡಿಮೆ ಮಾಡಲು",
                    "ಪ್ರತಿ ಆಪ್‌ಗೆ ಎಲ್ಲದರ ಪ್ರವೇಶ ನೀಡಲು",
                    "ಇದು ಎಂದಿಗೂ ಉಪಯುಕ್ತವಲ್ಲ"
                ],
                "hi": [
                    "अनावश्यक जानकारी तक पहुँच सीमित करने के लिए",
                    "हर ऐप को सब कुछ देने के लिए",
                    "यह कभी उपयोगी नहीं"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "A calculator app asks for access to your contacts. What should you do?",
                "kn": "ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಆಪ್ ಸಂಪರ್ಕಗಳ ಅನುಮತಿ ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "कैलकुलेटर ऐप संपर्कों की अनुमति माँगे तो क्या करें?"
            },
            "options": {
                "en": [
                    "Allow without checking",
                    "Question why it needs that access",
                    "Share more permissions"
                ],
                "kn": [
                    "ಪರಿಶೀಲಿಸದೆ ಅನುಮತಿಸಿ",
                    "ಅದಕ್ಕೆ ಆ ಅನುಮತಿ ಏಕೆ ಬೇಕು ಎಂದು ಪರಿಶೀಲಿಸಿ",
                    "ಇನ್ನಷ್ಟು ಅನುಮತಿಗಳನ್ನು ನೀಡಿ"
                ],
                "hi": [
                    "बिना जाँचे अनुमति दें",
                    "जाँचें कि उसे इसकी ज़रूरत क्यों है",
                    "और अनुमतियाँ दें"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "If your phone is lost, what should you do?",
                "kn": "ಫೋನ್ ಕಳೆದುಹೋದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "फोन खो जाए तो क्या करना चाहिए?"
            },
            "options": {
                "en": [
                    "Tell a trusted adult/person and contact your mobile provider to secure the SIM",
                    "Share your passwords publicly",
                    "Ignore it"
                ],
                "kn": [
                    "ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಗೆ ತಿಳಿಸಿ SIM ಸುರಕ್ಷತೆಗೆ ಮೊಬೈಲ್ ಸೇವಾ ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ",
                    "ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ",
                    "ನಿರ್ಲಕ್ಷಿಸಿ"
                ],
                "hi": [
                    "विश्वसनीय व्यक्ति को बताएँ और SIM सुरक्षित करने के लिए सेवा प्रदाता से संपर्क करें",
                    "पासवर्ड सार्वजनिक करें",
                    "अनदेखा करें"
                ]
            },
            "answer": 0
        }
    ],
    "7": [
        {
            "question": {
                "en": "How can you identify a genuine government service website?",
                "kn": "ನಿಜವಾದ ಸರ್ಕಾರಿ ಸೇವಾ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಹೇಗೆ ಗುರುತಿಸಬಹುದು?",
                "hi": "असली सरकारी सेवा वेबसाइट कैसे पहचानें?"
            },
            "options": {
                "en": [
                    "Check the official government domain and trusted sources",
                    "Use any sponsored link",
                    "Trust a forwarded URL"
                ],
                "kn": [
                    "ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಡೊಮೇನ್ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
                    "ಯಾವುದೇ ಜಾಹೀರಾತಿನ ಲಿಂಕ್ ಬಳಸಿ",
                    "ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ URL ನಂಬಿ"
                ],
                "hi": [
                    "आधिकारिक सरकारी डोमेन और विश्वसनीय स्रोत जाँचें",
                    "कोई भी विज्ञापन लिंक खोलें",
                    "फॉरवर्ड URL पर भरोसा करें"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "What is DigiLocker commonly used for?",
                "kn": "DigiLocker ಅನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವುದಕ್ಕಾಗಿ ಬಳಸುತ್ತಾರೆ?",
                "hi": "DigiLocker का उपयोग आमतौर पर किसलिए होता है?"
            },
            "options": {
                "en": [
                    "Accessing and storing digital documents",
                    "Sending money to strangers",
                    "Making social-media posts"
                ],
                "kn": [
                    "ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲು ಮತ್ತು ಸಂಗ್ರಹಿಸಲು",
                    "ಅಪರಿಚಿತರಿಗೆ ಹಣ ಕಳುಹಿಸಲು",
                    "ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಪೋಸ್ಟ್ ಮಾಡಲು"
                ],
                "hi": [
                    "डिजिटल दस्तावेज़ देखने और सुरक्षित रखने के लिए",
                    "अजनबियों को पैसे भेजने के लिए",
                    "सोशल मीडिया पोस्ट बनाने के लिए"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "In a practice lesson, should you enter your real Aadhaar number or OTP?",
                "kn": "ಅಭ್ಯಾಸ ಪಾಠದಲ್ಲಿ ನಿಜವಾದ ಆಧಾರ್ ಸಂಖ್ಯೆ ಅಥವಾ OTP ನಮೂದಿಸಬೇಕೇ?",
                "hi": "अभ्यास पाठ में असली आधार नंबर या OTP डालना चाहिए?"
            },
            "options": {
                "en": [
                    "Yes, if asked",
                    "No; use only demonstration data",
                    "Share it with classmates"
                ],
                "kn": [
                    "ಕೇಳಿದರೆ ಹೌದು",
                    "ಬೇಡ; ಮಾದರಿ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ಬಳಸಿ",
                    "ಸಹಪಾಠಿಗಳೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ"
                ],
                "hi": [
                    "हाँ, अगर माँगा जाए",
                    "नहीं; केवल डेमो जानकारी इस्तेमाल करें",
                    "सहपाठियों से साझा करें"
                ]
            },
            "answer": 1
        }
    ],
    "8": [
        {
            "question": {
                "en": "What should you do after using voice typing?",
                "kn": "ಧ್ವನಿ ಟೈಪಿಂಗ್ ಬಳಸಿದ ನಂತರ ಏನು ಮಾಡಬೇಕು?",
                "hi": "वॉइस टाइपिंग के बाद क्या करना चाहिए?"
            },
            "options": {
                "en": [
                    "Review the text before sending",
                    "Send without checking",
                    "Assume every word is correct"
                ],
                "kn": [
                    "ಕಳುಹಿಸುವ ಮೊದಲು ಪಠ್ಯ ಪರಿಶೀಲಿಸಿ",
                    "ಪರಿಶೀಲಿಸದೆ ಕಳುಹಿಸಿ",
                    "ಎಲ್ಲ ಪದಗಳು ಸರಿಯಾಗಿವೆ ಎಂದು ಊಹಿಸಿ"
                ],
                "hi": [
                    "भेजने से पहले लिखे पाठ को जाँचें",
                    "बिना जाँचे भेजें",
                    "मान लें कि हर शब्द सही है"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "Which information should you avoid speaking aloud to a voice assistant?",
                "kn": "ಧ್ವನಿ ಸಹಾಯಕನಿಗೆ ಯಾವ ಮಾಹಿತಿಯನ್ನು ಹೇಳಬಾರದು?",
                "hi": "वॉइस असिस्टेंट को कौन-सी जानकारी बोलने से बचना चाहिए?"
            },
            "options": {
                "en": [
                    "A weather question",
                    "A password or PIN",
                    "A general reminder"
                ],
                "kn": [
                    "ಹವಾಮಾನ ಪ್ರಶ್ನೆ",
                    "ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN",
                    "ಸಾಮಾನ್ಯ ನೆನಪಿನ ಸೂಚನೆ"
                ],
                "hi": [
                    "मौसम का सवाल",
                    "पासवर्ड या PIN",
                    "सामान्य रिमाइंडर"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What is a useful task for a digital assistant?",
                "kn": "ಡಿಜಿಟಲ್ ಸಹಾಯಕನ ಉಪಯುಕ್ತ ಕೆಲಸ ಯಾವುದು?",
                "hi": "डिजिटल असिस्टेंट का उपयोगी काम क्या है?"
            },
            "options": {
                "en": [
                    "Setting a reminder",
                    "Sharing your PIN",
                    "Approving unknown payments"
                ],
                "kn": [
                    "ನೆನಪಿನ ಸೂಚನೆ ಹೊಂದಿಸುವುದು",
                    "ನಿಮ್ಮ PIN ಹಂಚಿಕೊಳ್ಳುವುದು",
                    "ಅಪರಿಚಿತ ಪಾವತಿಗಳನ್ನು ಅನುಮೋದಿಸುವುದು"
                ],
                "hi": [
                    "रिमाइंडर लगाना",
                    "अपना PIN साझा करना",
                    "अनजान भुगतान मंज़ूर करना"
                ]
            },
            "answer": 0
        }
    ],
    "9": [
        {
            "question": {
                "en": "Where should you obtain your bank statement?",
                "kn": "ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಅನ್ನು ಎಲ್ಲಿಂದ ಪಡೆಯಬೇಕು?",
                "hi": "बैंक स्टेटमेंट कहाँ से लेना चाहिए?"
            },
            "options": {
                "en": [
                    "Through the official bank app, website or branch",
                    "From an unknown link",
                    "From a stranger"
                ],
                "kn": [
                    "ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆಪ್, ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಶಾಖೆಯಿಂದ",
                    "ಅಪರಿಚಿತ ಲಿಂಕ್‌ನಿಂದ",
                    "ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಯಿಂದ"
                ],
                "hi": [
                    "आधिकारिक बैंक ऐप, वेबसाइट या शाखा से",
                    "अनजान लिंक से",
                    "किसी अजनबी से"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "A stranger at an ATM offers to help and asks for your PIN. What should you do?",
                "kn": "ATM ನಲ್ಲಿ ಅಪರಿಚಿತರು ಸಹಾಯ ಮಾಡುವುದಾಗಿ ಹೇಳಿ PIN ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "ATM पर कोई अजनबी मदद के नाम पर PIN माँगे तो क्या करें?"
            },
            "options": {
                "en": [
                    "Tell them the PIN",
                    "Decline and keep your PIN private",
                    "Hand over your card"
                ],
                "kn": [
                    "PIN ಹೇಳಿ",
                    "ನಿರಾಕರಿಸಿ PIN ರಹಸ್ಯವಾಗಿಡಿ",
                    "ಕಾರ್ಡ್ ನೀಡಿ"
                ],
                "hi": [
                    "PIN बता दें",
                    "मना करें और PIN गोपनीय रखें",
                    "कार्ड दे दें"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What should you do if you notice an unknown transaction?",
                "kn": "ಅಪರಿಚಿತ ವಹಿವಾಟು ಕಂಡುಬಂದರೆ ಏನು ಮಾಡಬೇಕು?",
                "hi": "अनजान लेन-देन दिखे तो क्या करें?"
            },
            "options": {
                "en": [
                    "Ignore it",
                    "Contact your bank through official channels promptly",
                    "Share your PIN online"
                ],
                "kn": [
                    "ನಿರ್ಲಕ್ಷಿಸಿ",
                    "ತಕ್ಷಣ ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ",
                    "PIN ಅನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ"
                ],
                "hi": [
                    "अनदेखा करें",
                    "जल्दी आधिकारिक माध्यम से बैंक से संपर्क करें",
                    "PIN ऑनलाइन साझा करें"
                ]
            },
            "answer": 1
        }
    ],
    "10": [
        {
            "question": {
                "en": "What is useful to prepare before an online doctor consultation?",
                "kn": "ಆನ್‌ಲೈನ್ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗೆ ಮೊದಲು ಏನು ಸಿದ್ಧಪಡಿಸಬೇಕು?",
                "hi": "ऑनलाइन डॉक्टर परामर्श से पहले क्या तैयार करें?"
            },
            "options": {
                "en": [
                    "Your symptoms and questions",
                    "Your bank PIN",
                    "A stranger's password"
                ],
                "kn": [
                    "ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಮತ್ತು ಪ್ರಶ್ನೆಗಳು",
                    "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ PIN",
                    "ಅಪರಿಚಿತರ ಪಾಸ್‌ವರ್ಡ್"
                ],
                "hi": [
                    "अपने लक्षण और सवाल",
                    "अपना बैंक PIN",
                    "किसी अजनबी का पासवर्ड"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "When should you share medical reports online?",
                "kn": "ವೈದ್ಯಕೀಯ ವರದಿಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾವಾಗ ಹಂಚಿಕೊಳ್ಳಬೇಕು?",
                "hi": "ऑनलाइन मेडिकल रिपोर्ट कब साझा करनी चाहिए?"
            },
            "options": {
                "en": [
                    "With any person who asks",
                    "Only through a verified healthcare service when needed",
                    "In a public comment"
                ],
                "kn": [
                    "ಕೇಳುವ ಯಾರೊಂದಿಗಾದರೂ",
                    "ಅಗತ್ಯವಿದ್ದಾಗ ಪರಿಶೀಲಿತ ಆರೋಗ್ಯ ಸೇವೆಯ ಮೂಲಕ ಮಾತ್ರ",
                    "ಸಾರ್ವಜನಿಕ ಕಾಮೆಂಟ್‌ನಲ್ಲಿ"
                ],
                "hi": [
                    "माँगने वाले किसी भी व्यक्ति से",
                    "ज़रूरत पर केवल सत्यापित स्वास्थ्य सेवा के माध्यम से",
                    "सार्वजनिक टिप्पणी में"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What should you do in a medical emergency?",
                "kn": "ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಏನು ಮಾಡಬೇಕು?",
                "hi": "चिकित्सकीय आपात स्थिति में क्या करना चाहिए?"
            },
            "options": {
                "en": [
                    "Wait for an online appointment",
                    "Seek immediate local emergency medical help",
                    "Send a message to an unknown account"
                ],
                "kn": [
                    "ಆನ್‌ಲೈನ್ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಾಗಿ ಕಾಯಿರಿ",
                    "ತಕ್ಷಣ ಸ್ಥಳೀಯ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ",
                    "ಅಪರಿಚಿತ ಖಾತೆಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ"
                ],
                "hi": [
                    "ऑनलाइन अपॉइंटमेंट का इंतज़ार करें",
                    "तुरंत स्थानीय आपात चिकित्सा सहायता लें",
                    "अनजान खाते को संदेश भेजें"
                ]
            },
            "answer": 1
        }
    ],
    "11": [
        {
            "question": {
                "en": "Who should be able to see your profile photo?",
                "kn": "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಫೋಟೋವನ್ನು ಯಾರು ನೋಡಬೇಕು?",
                "hi": "आपकी प्रोफ़ाइल फोटो किसे दिखनी चाहिए?"
            },
            "options": {
                "en": [
                    "Everyone by default",
                    "Only the audience you choose in privacy settings",
                    "Unknown callers only"
                ],
                "kn": [
                    "ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಎಲ್ಲರೂ",
                    "ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ನೀವು ಆಯ್ಕೆ ಮಾಡಿದವರು ಮಾತ್ರ",
                    "ಅಪರಿಚಿತ ಕರೆ ಮಾಡುವವರು ಮಾತ್ರ"
                ],
                "hi": [
                    "डिफ़ॉल्ट रूप से सभी को",
                    "गोपनीयता सेटिंग में चुने गए लोगों को ही",
                    "केवल अनजान कॉल करने वालों को"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What can you do about a suspicious WhatsApp contact?",
                "kn": "ಅನುಮಾನಾಸ್ಪದ WhatsApp ಸಂಪರ್ಕದ ಬಗ್ಗೆ ಏನು ಮಾಡಬಹುದು?",
                "hi": "संदिग्ध WhatsApp संपर्क के साथ क्या कर सकते हैं?"
            },
            "options": {
                "en": [
                    "Share private details",
                    "Block and report the contact",
                    "Send them your verification code"
                ],
                "kn": [
                    "ಖಾಸಗಿ ವಿವರ ಹಂಚಿಕೊಳ್ಳಿ",
                    "ಸಂಪರ್ಕವನ್ನು ನಿರ್ಬಂಧಿಸಿ ಮತ್ತು ವರದಿ ಮಾಡಿ",
                    "ಪರಿಶೀಲನಾ ಕೋಡ್ ಕಳುಹಿಸಿ"
                ],
                "hi": [
                    "निजी जानकारी साझा करें",
                    "संपर्क को ब्लॉक और रिपोर्ट करें",
                    "सत्यापन कोड भेजें"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "Which setting helps control who sees your personal information?",
                "kn": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಯಾರು ನೋಡಬಹುದು ಎಂಬುದನ್ನು ಯಾವ ಸೆಟ್ಟಿಂಗ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ?",
                "hi": "आपकी निजी जानकारी कौन देख सकता है, यह कौन-सी सेटिंग नियंत्रित करती है?"
            },
            "options": {
                "en": [
                    "Privacy settings",
                    "Screen brightness",
                    "Ringtone volume"
                ],
                "kn": [
                    "ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
                    "ಪರದೆ ಬೆಳಕು",
                    "ರಿಂಗ್‌ಟೋನ್ ಧ್ವನಿ"
                ],
                "hi": [
                    "गोपनीयता सेटिंग्स",
                    "स्क्रीन की चमक",
                    "रिंगटोन की आवाज़"
                ]
            },
            "answer": 0
        }
    ],
    "12": [
        {
            "question": {
                "en": "If you suspect a digital payment scam, what should you do first?",
                "kn": "ಡಿಜಿಟಲ್ ಪಾವತಿ ವಂಚನೆ ಎಂದು ಅನುಮಾನಿಸಿದರೆ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?",
                "hi": "डिजिटल भुगतान धोखाधड़ी का संदेह हो तो पहले क्या करें?"
            },
            "options": {
                "en": [
                    "Stop communicating and verify through official channels",
                    "Send more money",
                    "Share another OTP"
                ],
                "kn": [
                    "ಸಂಪರ್ಕ ನಿಲ್ಲಿಸಿ ಅಧಿಕೃತ ಮಾರ್ಗದಿಂದ ಪರಿಶೀಲಿಸಿ",
                    "ಇನ್ನಷ್ಟು ಹಣ ಕಳುಹಿಸಿ",
                    "ಮತ್ತೊಂದು OTP ಹಂಚಿಕೊಳ್ಳಿ"
                ],
                "hi": [
                    "बातचीत रोकें और आधिकारिक माध्यम से जाँचें",
                    "और पैसे भेजें",
                    "दूसरा OTP साझा करें"
                ]
            },
            "answer": 0
        },
        {
            "question": {
                "en": "Which information must never be shared with others?",
                "kn": "ಯಾವ ಮಾಹಿತಿಯನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬಾರದು?",
                "hi": "कौन-सी जानकारी किसी से साझा नहीं करनी चाहिए?"
            },
            "options": {
                "en": [
                    "A public website address",
                    "Your password, PIN or OTP",
                    "A general safety tip"
                ],
                "kn": [
                    "ಸಾರ್ವಜನಿಕ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ",
                    "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್, PIN ಅಥವಾ OTP",
                    "ಸಾಮಾನ್ಯ ಸುರಕ್ಷತಾ ಸಲಹೆ"
                ],
                "hi": [
                    "सार्वजनिक वेबसाइट पता",
                    "आपका पासवर्ड, PIN या OTP",
                    "सामान्य सुरक्षा सुझाव"
                ]
            },
            "answer": 1
        },
        {
            "question": {
                "en": "What should you do before sharing information with others?",
                "kn": "ಮಾಹಿತಿಯನ್ನು ಇತರರೊಂದಿಗೆ ಹಂಚುವ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?",
                "hi": "जानकारी साझा करने से पहले क्या करना चाहिए?"
            },
            "options": {
                "en": [
                    "Verify that it is accurate and from a reliable source",
                    "Forward it without reading",
                    "Trust every viral post"
                ],
                "kn": [
                    "ಅದು ಸರಿಯಾಗಿದೆಯೇ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲದ್ದೇ ಎಂದು ಪರಿಶೀಲಿಸಿ",
                    "ಓದದೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
                    "ಪ್ರತಿ ವೈರಲ್ ಪೋಸ್ಟ್ ನಂಬಿ"
                ],
                "hi": [
                    "जाँचें कि वह सही और विश्वसनीय स्रोत से है",
                    "बिना पढ़े आगे भेजें",
                    "हर वायरल पोस्ट पर भरोसा करें"
                ]
            },
            "answer": 0
        }
    ]
};

    function buildLocalizedQuestions(questionSet) {
        return questionSet.map(item => ({
            question: item.question,
            options: item.options,
            answer: item.answer
        }));
    }

    const genericExamples = {
        en: "A person receives a suspicious message asking for private information. The safe response is to stop, avoid replying and verify through an official source.",
        kn: "ಒಬ್ಬರಿಗೆ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಬರುತ್ತದೆ. ಪ್ರತಿಕ್ರಿಯಿಸದೆ ಅಧಿಕೃತ ಮೂಲದಿಂದ ಪರಿಶೀಲಿಸುವುದು ಸುರಕ್ಷಿತ.",
        hi: "किसी व्यक्ति को निजी जानकारी माँगने वाला संदिग्ध संदेश मिलता है। जवाब देने के बजाय आधिकारिक स्रोत से जाँच करना सुरक्षित है।"
    };

    const genericPoints = {
        en: [
            "Protect personal information.",
            "Use official websites and applications.",
            "Stop before acting on suspicious messages.",
            "Ask a trusted person for help when needed."
        ],
        kn: [
            "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಿ.",
            "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆಪ್ ಬಳಸಿ.",
            "ಸಂದೇಹಾಸ್ಪದ ಸಂದೇಶಗಳ ಮೇಲೆ ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ನಿಲ್ಲಿಸಿ.",
            "ಅಗತ್ಯವಿದ್ದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯ ಸಹಾಯ ಪಡೆಯಿರಿ."
        ],
        hi: [
            "व्यक्तिगत जानकारी सुरक्षित रखें।",
            "आधिकारिक वेबसाइट और ऐप उपयोग करें।",
            "संदिग्ध संदेशों पर कार्रवाई करने से पहले रुकें।",
            "जरूरत पड़ने पर भरोसेमंद व्यक्ति से मदद लें।"
        ]
    };

    const genericObjectives = {
        en: [
            "Understand the topic.",
            "Recognize common risks.",
            "Choose safer digital habits."
        ],
        kn: [
            "ವಿಷಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
            "ಸಾಮಾನ್ಯ ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ.",
            "ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಅಭ್ಯಾಸಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ."
        ],
        hi: [
            "विषय को समझें।",
            "सामान्य जोखिम पहचानें।",
            "सुरक्षित डिजिटल आदतें अपनाएँ।"
        ]
    };

    additionalLessons.forEach((item, index) => {
        const id = index + 3;

        lessons.push({
            id,
            title: {
                en: item.en[0],
                kn: item.kn[0],
                hi: item.hi[0]
            },
            description: {
                en: item.en[1],
                kn: item.kn[1],
                hi: item.hi[1]
            },
            objectives: genericObjectives,
            body: {
                en: [
                    {
                        heading: "Understanding the topic",
                        text: item.en[1] + " Always use trusted and official digital services."
                    },
                    {
                        heading: "Recognizing risks",
                        text: "Be careful with unexpected messages, unknown contacts, requests for confidential information and offers that seem too good to be true."
                    },
                    {
                        heading: "Staying safe",
                        text: "Stop before responding to suspicious requests. Verify information using official sources and ask a trusted person for help when needed."
                    }
                ],
                kn: [
                    {
                        heading: "ವಿಷಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
                        text: item.kn[1] + " ಯಾವಾಗಲೂ ವಿಶ್ವಾಸಾರ್ಹ ಮತ್ತು ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಬಳಸಿ."
                    },
                    {
                        heading: "ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ",
                        text: "ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶಗಳು, ಅಪರಿಚಿತ ಸಂಪರ್ಕಗಳು ಮತ್ತು ರಹಸ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವ ವಿನಂತಿಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ."
                    },
                    {
                        heading: "ಸುರಕ್ಷಿತವಾಗಿರಿ",
                        text: "ಅನುಮಾನಾಸ್ಪದ ವಿನಂತಿಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಮೊದಲು ನಿಲ್ಲಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲದಿಂದ ಪರಿಶೀಲಿಸಿ."
                    }
                ],
                hi: [
                    {
                        heading: "विषय को समझें",
                        text: item.hi[1] + " हमेशा विश्वसनीय और आधिकारिक डिजिटल सेवाओं का उपयोग करें।"
                    },
                    {
                        heading: "जोखिम पहचानें",
                        text: "अनजान संपर्कों, अचानक आए संदेशों और गोपनीय जानकारी माँगने वाले अनुरोधों से सावधान रहें।"
                    },
                    {
                        heading: "सुरक्षित रहें",
                        text: "संदिग्ध अनुरोधों का जवाब देने से पहले रुकें और आधिकारिक स्रोत से जाँचें।"
                    }
                ]
            },
            keyPoints: genericPoints,
            example: genericExamples,
            questions: buildLocalizedQuestions(lessonQuizQuestions[id])
        });
    });

/* =====================================================
   ADDITIONAL DETAILED TOPICS FOR ALL 12 LESSONS
   Existing lesson content is preserved.
   Languages: English, Kannada and Hindi.
===================================================== */

const extraLessonTopics = {
    1: {
        en: [
            {
                heading: "5. Connecting to Wi-Fi and Mobile Data",
                text: "To connect to Wi-Fi, open your phone Settings, select Wi-Fi, choose a trusted network and enter its password if required. Mobile data uses your SIM card's internet service. You can turn it on or off from the quick settings panel. Be careful when using public Wi-Fi for private activities."
            },
            {
                heading: "6. Saving Contacts and Adjusting Phone Settings",
                text: "Open the Contacts application and select Add Contact. Enter a person's name and phone number, then save it. You can also adjust screen brightness, ringtone volume and text size through Settings. Increasing text size can make reading easier."
            }
        ],
        kn: [
            {
                heading: "5. Wi-Fi ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ ಸಂಪರ್ಕಿಸುವುದು",
                text: "Wi-Fi ಸಂಪರ್ಕಿಸಲು Settings ತೆರೆಯಿರಿ. Wi-Fi ಆಯ್ಕೆಮಾಡಿ, ವಿಶ್ವಾಸಾರ್ಹ ನೆಟ್‌ವರ್ಕ್ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಅದರ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. ಮೊಬೈಲ್ ಡೇಟಾ ನಿಮ್ಮ SIM ಕಾರ್ಡ್‌ನ ಇಂಟರ್ನೆಟ್ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ. ಸಾರ್ವಜನಿಕ Wi-Fi ಬಳಸುವಾಗ ಖಾಸಗಿ ಕೆಲಸಗಳನ್ನು ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಿ."
            },
            {
                heading: "6. ಸಂಪರ್ಕಗಳನ್ನು ಉಳಿಸುವುದು ಮತ್ತು ಫೋನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬದಲಾಯಿಸುವುದು",
                text: "Contacts ಆಪ್ ತೆರೆಯಿರಿ ಮತ್ತು Add Contact ಆಯ್ಕೆಮಾಡಿ. ವ್ಯಕ್ತಿಯ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ ಉಳಿಸಿ. Settings ಮೂಲಕ ಪರದೆಯ ಬೆಳಕು, ರಿಂಗ್‌ಟೋನ್ ಧ್ವನಿ ಮತ್ತು ಅಕ್ಷರಗಳ ಗಾತ್ರವನ್ನು ಬದಲಾಯಿಸಬಹುದು. ಅಕ್ಷರಗಳ ಗಾತ್ರ ಹೆಚ್ಚಿಸಿದರೆ ಓದಲು ಸುಲಭವಾಗುತ್ತದೆ."
            }
        ],
        hi: [
            {
                heading: "5. Wi-Fi और मोबाइल डेटा से जुड़ना",
                text: "Wi-Fi से जुड़ने के लिए Settings खोलें, Wi-Fi चुनें और किसी भरोसेमंद नेटवर्क को चुनें। जरूरत पड़ने पर उसका पासवर्ड डालें। मोबाइल डेटा आपके SIM कार्ड की इंटरनेट सेवा का उपयोग करता है। सार्वजनिक Wi-Fi पर निजी काम करने से बचें।"
            },
            {
                heading: "6. संपर्क सेव करना और फोन की सेटिंग बदलना",
                text: "Contacts ऐप खोलें और Add Contact चुनें। व्यक्ति का नाम और फोन नंबर लिखकर सेव करें। Settings में स्क्रीन की रोशनी, रिंगटोन की आवाज और अक्षरों का आकार बदल सकते हैं। अक्षरों का आकार बढ़ाने से पढ़ना आसान हो सकता है।"
            }
        ]
    },

    2: {
        en: [
            {
                heading: "5. Understanding QR Code Payments",
                text: "A QR code can contain payment information. Before making a payment, check the displayed recipient name and amount carefully. Do not scan unknown QR codes or approve unexpected payment requests. Remember that scanning a code does not mean you are receiving money."
            },
            {
                heading: "6. Understanding Pending and Failed Payments",
                text: "Sometimes a payment may show Pending or Failed. Do not immediately repeat the payment. First check the transaction history in your payment application. If money was deducted, contact your bank or payment application's official support using verified contact details. Keep the transaction reference for follow-up."
            }
        ],
        kn: [
            {
                heading: "5. QR ಕೋಡ್ ಪಾವತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
                text: "QR ಕೋಡ್‌ನಲ್ಲಿ ಪಾವತಿ ಮಾಹಿತಿ ಇರಬಹುದು. ಪಾವತಿಸುವ ಮೊದಲು ತೋರಿಸುವ ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ. ಅಪರಿಚಿತ QR ಕೋಡ್‌ಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಅನಿರೀಕ್ಷಿತ ಪಾವತಿ ವಿನಂತಿಗಳನ್ನು ಅನುಮೋದಿಸಬೇಡಿ. QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ಹಣ ಸ್ವೀಕರಿಸುತ್ತೀರಿ ಎಂದರ್ಥವಲ್ಲ."
            },
            {
                heading: "6. ಬಾಕಿ ಮತ್ತು ವಿಫಲ ಪಾವತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
                text: "ಕೆಲವೊಮ್ಮೆ ಪಾವತಿ Pending ಅಥವಾ Failed ಎಂದು ತೋರಿಸಬಹುದು. ತಕ್ಷಣ ಮತ್ತೊಮ್ಮೆ ಪಾವತಿಸಬೇಡಿ. ಮೊದಲು ಪಾವತಿ ಆಪ್‌ನ ವಹಿವಾಟಿನ ಇತಿಹಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ. ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಆಪ್ ಸಹಾಯವಾಣಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ."
            }
        ],
        hi: [
            {
                heading: "5. QR कोड भुगतान को समझना",
                text: "QR कोड में भुगतान की जानकारी हो सकती है। भुगतान करने से पहले प्राप्तकर्ता का नाम और राशि ध्यान से जाँचें। अनजान QR कोड स्कैन न करें और अचानक आए भुगतान अनुरोध स्वीकार न करें। QR कोड स्कैन करने का अर्थ यह नहीं है कि आपको पैसे मिल रहे हैं।"
            },
            {
                heading: "6. लंबित और असफल भुगतान समझना",
                text: "कभी-कभी भुगतान Pending या Failed दिखाई दे सकता है। तुरंत दोबारा भुगतान न करें। पहले ऐप में लेन-देन का इतिहास देखें। यदि पैसे कट गए हैं, तो सत्यापित संपर्क विवरण से बैंक या भुगतान ऐप की आधिकारिक सहायता सेवा से संपर्क करें।"
            }
        ]
    },

    3: {
        en: [
            {
                heading: "4. Fake Customer Care and Prize Scams",
                text: "Scammers may pretend to be bank employees, customer-care representatives or lottery organizers. They may promise prizes or ask for confidential details. Never share an OTP, PIN or password. Find customer-care information on the organisation's official website instead of trusting a number sent by a stranger."
            },
            {
                heading: "5. Fake Job and Online Shopping Offers",
                text: "Be careful with job offers that demand registration fees or promise unusually high earnings for very little work. Fake shopping offers may advertise products at unrealistic prices. Check the seller, reviews and return policy before buying. Do not pay unknown people simply because they create urgency."
            }
        ],
        kn: [
            {
                heading: "4. ನಕಲಿ ಗ್ರಾಹಕ ಸೇವೆ ಮತ್ತು ಬಹುಮಾನ ವಂಚನೆಗಳು",
                text: "ವಂಚಕರು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ, ಗ್ರಾಹಕ ಸೇವಾ ಪ್ರತಿನಿಧಿಗಳು ಅಥವಾ ಲಾಟರಿ ಆಯೋಜಕರಂತೆ ನಟಿಸಬಹುದು. ಅವರು ಬಹುಮಾನ ನೀಡುವುದಾಗಿ ಹೇಳಿ ರಹಸ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳಬಹುದು. OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ಗ್ರಾಹಕ ಸೇವೆಯ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
            },
            {
                heading: "5. ನಕಲಿ ಉದ್ಯೋಗ ಮತ್ತು ಆನ್‌ಲೈನ್ ಖರೀದಿ ಕೊಡುಗೆಗಳು",
                text: "ಉದ್ಯೋಗಕ್ಕಾಗಿ ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುವ ಅಥವಾ ಕಡಿಮೆ ಕೆಲಸಕ್ಕೆ ಹೆಚ್ಚು ಹಣ ನೀಡುವುದಾಗಿ ಹೇಳುವ ಕೊಡುಗೆಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ. ಖರೀದಿಸುವ ಮೊದಲು ಮಾರಾಟಗಾರ, ವಿಮರ್ಶೆಗಳು ಮತ್ತು ವಾಪಸಾತಿ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
            }
        ],
        hi: [
            {
                heading: "4. नकली ग्राहक सेवा और इनाम की धोखाधड़ी",
                text: "धोखेबाज बैंक कर्मचारी, ग्राहक सेवा प्रतिनिधि या लॉटरी आयोजक बनकर बात कर सकते हैं। वे इनाम का लालच देकर गोपनीय जानकारी माँग सकते हैं। OTP, PIN या पासवर्ड साझा न करें। ग्राहक सेवा का नंबर आधिकारिक वेबसाइट से ही प्राप्त करें।"
            },
            {
                heading: "5. नकली नौकरी और ऑनलाइन खरीदारी के ऑफर",
                text: "ऐसी नौकरी से सावधान रहें जो पहले पंजीकरण शुल्क माँगती है या बहुत कम काम के बदले बहुत अधिक कमाई का वादा करती है। खरीदारी से पहले विक्रेता, समीक्षाएँ और वापसी की शर्तें जाँचें।"
            }
        ]
    },

    4: {
        en: [
            {
                heading: "4. Fake KYC and Electricity Bill Messages",
                text: "A message may falsely claim that your bank account, SIM card or electricity connection will be blocked unless you click a link. Do not use the link in the message. Contact the bank or service provider through its official application, website or verified customer-care number."
            },
            {
                heading: "5. Checking Links Before Opening Them",
                text: "Look carefully at a website address before opening it. Fake websites may use names that look similar to genuine organisations. Avoid shortened or unexpected links. Never enter passwords, OTPs or payment details on a website reached through a suspicious message."
            }
        ],
        kn: [
            {
                heading: "4. ನಕಲಿ KYC ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್ ಸಂದೇಶಗಳು",
                text: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ, SIM ಕಾರ್ಡ್ ಅಥವಾ ವಿದ್ಯುತ್ ಸಂಪರ್ಕವನ್ನು ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ ಎಂದು ಸಂದೇಶ ಬರಬಹುದು. ಆ ಸಂದೇಶದಲ್ಲಿರುವ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ. ಅಧಿಕೃತ ಆಪ್, ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಪರಿಶೀಲಿಸಿದ ಗ್ರಾಹಕ ಸೇವೆಯ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ."
            },
            {
                heading: "5. ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ಪರಿಶೀಲಿಸುವುದು",
                text: "ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ. ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ನಿಜವಾದ ಸಂಸ್ಥೆಗಳ ಹೆಸರಿನಂತೆಯೇ ಕಾಣಬಹುದು. ಅಪರಿಚಿತ ಅಥವಾ ಚಿಕ್ಕದಾಗಿ ಬದಲಾಯಿಸಿದ ಲಿಂಕ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ. ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಮೂಲಕ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ."
            }
        ],
        hi: [
            {
                heading: "4. नकली KYC और बिजली बिल के संदेश",
                text: "कोई संदेश दावा कर सकता है कि आपका बैंक खाता, SIM कार्ड या बिजली कनेक्शन बंद हो जाएगा। ऐसे संदेश में दिए गए लिंक पर क्लिक न करें। आधिकारिक ऐप, वेबसाइट या सत्यापित ग्राहक सेवा से संपर्क करें।"
            },
            {
                heading: "5. लिंक खोलने से पहले जाँच करना",
                text: "वेबसाइट का पता ध्यान से देखें। नकली वेबसाइट असली संस्था के नाम जैसी दिख सकती है। अनजान या छोटे किए गए लिंक से बचें। संदिग्ध संदेश से खोली गई वेबसाइट पर पासवर्ड या OTP न डालें।"
            }
        ]
    },

    5: {
        en: [
            {
                heading: "4. Checking Forwarded Messages",
                text: "A forwarded message is not automatically true. It may contain old, incomplete or false information. Before sharing it, check whether trusted news organisations or official sources report the same information. If you cannot verify it, do not forward it."
            },
            {
                heading: "5. Identifying Edited Photos and Videos",
                text: "Photos and videos can be edited or shared with misleading descriptions. A genuine photograph may be used to support a completely false story. Check when and where the image was originally published. Avoid making decisions based only on a forwarded picture or video."
            }
        ],
        kn: [
            {
                heading: "4. ಫಾರ್ವರ್ಡ್ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು",
                text: "ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ ಸಂದೇಶವೆಲ್ಲವೂ ನಿಜವಾಗಿರುವುದಿಲ್ಲ. ಅದರಲ್ಲಿ ಹಳೆಯ ಅಥವಾ ತಪ್ಪು ಮಾಹಿತಿ ಇರಬಹುದು. ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ವಿಶ್ವಾಸಾರ್ಹ ಸುದ್ದಿ ಸಂಸ್ಥೆಗಳು ಅಥವಾ ಅಧಿಕೃತ ಮೂಲಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. ಖಚಿತಪಡಿಸಲಾಗದಿದ್ದರೆ ಅದನ್ನು ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ."
            },
            {
                heading: "5. ಬದಲಾಯಿಸಿದ ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊಗಳನ್ನು ಗುರುತಿಸುವುದು",
                text: "ಫೋಟೋ ಮತ್ತು ವೀಡಿಯೊಗಳನ್ನು ಬದಲಾಯಿಸಿ ತಪ್ಪು ವಿವರಣೆಯೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಬಹುದು. ಚಿತ್ರವನ್ನು ಮೊದಲು ಎಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ. ಫಾರ್ವರ್ಡ್ ಮಾಡಿದ ಚಿತ್ರ ಅಥವಾ ವೀಡಿಯೊವನ್ನೇ ನಂಬಿ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ."
            }
        ],
        hi: [
            {
                heading: "4. फॉरवर्ड किए गए संदेशों की जाँच",
                text: "हर फॉरवर्ड किया गया संदेश सच नहीं होता। उसमें पुरानी या गलत जानकारी हो सकती है। साझा करने से पहले विश्वसनीय समाचार संस्थानों या आधिकारिक स्रोतों से जाँच करें। पुष्टि न होने पर उसे आगे न भेजें।"
            },
            {
                heading: "5. बदली हुई तस्वीरों और वीडियो को पहचानना",
                text: "तस्वीरों और वीडियो को बदलकर गलत विवरण के साथ साझा किया जा सकता है। जाँचें कि तस्वीर पहली बार कहाँ प्रकाशित हुई थी। केवल फॉरवर्ड की गई तस्वीर या वीडियो के आधार पर निर्णय न लें।"
            }
        ]
    },

    6: {
        en: [
            {
                heading: "4. Understanding App Permissions",
                text: "Applications may request access to your camera, microphone, contacts or location. Allow only the permissions needed for the app's purpose. For example, a calculator usually does not need access to your contacts. You can review permissions in your phone's Settings."
            },
            {
                heading: "5. What to Do If Your Phone Is Lost",
                text: "If your phone is lost, inform a trusted family member and contact your mobile network provider to ask about blocking the SIM. Contact your bank through official channels if banking applications were on the phone. Change important account passwords from a safe device."
            }
        ],
        kn: [
            {
                heading: "4. ಆಪ್ ಅನುಮತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
                text: "ಆಪ್‌ಗಳು ಕ್ಯಾಮೆರಾ, ಮೈಕ್ರೋಫೋನ್, ಸಂಪರ್ಕಗಳು ಅಥವಾ ಸ್ಥಳದ ಮಾಹಿತಿಗೆ ಅನುಮತಿ ಕೇಳಬಹುದು. ಆಪ್‌ಗೆ ಅಗತ್ಯವಿರುವ ಅನುಮತಿಗಳನ್ನು ಮಾತ್ರ ನೀಡಿ. ಉದಾಹರಣೆಗೆ, ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗೆ ನಿಮ್ಮ ಸಂಪರ್ಕಗಳ ಅನುಮತಿ ಸಾಮಾನ್ಯವಾಗಿ ಅಗತ್ಯವಿಲ್ಲ. Settings ನಲ್ಲಿ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು."
            },
            {
                heading: "5. ಫೋನ್ ಕಳೆದುಹೋದರೆ ಏನು ಮಾಡಬೇಕು?",
                text: "ಫೋನ್ ಕಳೆದುಹೋದರೆ ವಿಶ್ವಾಸಾರ್ಹ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು SIM ನಿರ್ಬಂಧಿಸುವ ಕುರಿತು ಮೊಬೈಲ್ ಸೇವಾ ಸಂಸ್ಥೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಫೋನ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕ್ ಆಪ್‌ಗಳಿದ್ದರೆ ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ. ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಮುಖ್ಯ ಖಾತೆಗಳ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ."
            }
        ],
        hi: [
            {
                heading: "4. ऐप की अनुमतियों को समझना",
                text: "ऐप कैमरा, माइक्रोफोन, संपर्क या स्थान की अनुमति माँग सकते हैं। केवल वही अनुमति दें जो ऐप के काम के लिए जरूरी हो। उदाहरण के लिए, कैलकुलेटर को आमतौर पर आपके संपर्कों की जरूरत नहीं होती। Settings में अनुमतियाँ जाँच सकते हैं।"
            },
            {
                heading: "5. फोन खो जाने पर क्या करें?",
                text: "फोन खोने पर परिवार के किसी भरोसेमंद सदस्य को बताएँ और SIM बंद करवाने के लिए मोबाइल सेवा प्रदाता से संपर्क करें। फोन में बैंक ऐप होने पर बैंक को आधिकारिक माध्यम से सूचित करें। किसी सुरक्षित डिवाइस से महत्वपूर्ण खातों के पासवर्ड बदलें।"
            }
        ]
    },

    7: {
        en: [
            {
                heading: "4. Using Government Websites Safely",
                text: "Government services may be available through official websites and applications. Check the website address carefully and look for the correct government department. Do not trust links sent by unknown people. A website that uses a government logo is not automatically genuine."
            },
            {
                heading: "5. Understanding DigiLocker and UMANG",
                text: "DigiLocker helps users access and store eligible digital documents. UMANG provides access to various government services. Learn about these services through their official websites. Never enter your Aadhaar number, OTP or other personal details into DigiSaathi's learning activities."
            }
        ],
        kn: [
            {
                heading: "4. ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸುವುದು",
                text: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆಪ್‌ಗಳ ಮೂಲಕ ಲಭ್ಯವಿರಬಹುದು. ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ ಮತ್ತು ಸರಿಯಾದ ಸರ್ಕಾರಿ ಇಲಾಖೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಅಪರಿಚಿತರು ಕಳುಹಿಸುವ ಲಿಂಕ್‌ಗಳನ್ನು ನಂಬಬೇಡಿ. ಸರ್ಕಾರಿ ಲೋಗೋ ಇದ್ದರೆ ಮಾತ್ರ ಅದು ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಎಂದರ್ಥವಲ್ಲ."
            },
            {
                heading: "5. DigiLocker ಮತ್ತು UMANG ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
                text: "DigiLocker ಅರ್ಹ ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲು ಮತ್ತು ಸಂಗ್ರಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. UMANG ವಿವಿಧ ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಮೂಲಕ ಈ ಸೇವೆಗಳನ್ನು ತಿಳಿಯಿರಿ. DigiSaathi ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ನಿಮ್ಮ Aadhaar ಸಂಖ್ಯೆ ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ."
            }
        ],
        hi: [
            {
                heading: "4. सरकारी वेबसाइटों का सुरक्षित उपयोग",
                text: "सरकारी सेवाएँ आधिकारिक वेबसाइटों और ऐप के माध्यम से मिल सकती हैं। वेबसाइट का पता और सही सरकारी विभाग जाँचें। अनजान लोगों द्वारा भेजे गए लिंक पर भरोसा न करें। केवल सरकारी लोगो होने से वेबसाइट असली साबित नहीं होती।"
            },
            {
                heading: "5. DigiLocker और UMANG को समझना",
                text: "DigiLocker योग्य डिजिटल दस्तावेज़ों को प्राप्त करने और सुरक्षित रखने में मदद करता है। UMANG कई सरकारी सेवाओं तक पहुँच देता है। इनके बारे में आधिकारिक वेबसाइटों से जानें। DigiSaathi की सीखने वाली गतिविधियों में अपना Aadhaar नंबर या OTP न डालें।"
            }
        ]
    },

    8: {
        en: [
            {
                heading: "4. Using Voice Typing",
                text: "Voice typing allows you to speak instead of typing every word. Open a supported keyboard or application, select the microphone symbol and speak clearly. Review the words on the screen before sending because speech recognition may make mistakes."
            },
            {
                heading: "5. Setting Reminders and Protecting Privacy",
                text: "A digital assistant can help set reminders for appointments or daily tasks. Avoid speaking passwords, PINs or confidential information near voice-enabled devices. Review the privacy settings of the assistant and use it only for information you are comfortable sharing."
            }
        ],
        kn: [
            {
                heading: "4. ಧ್ವನಿ ಟೈಪಿಂಗ್ ಬಳಸುವುದು",
                text: "ಧ್ವನಿ ಟೈಪಿಂಗ್ ಮೂಲಕ ಪದಗಳನ್ನು ಟೈಪ್ ಮಾಡುವ ಬದಲು ಮಾತನಾಡಬಹುದು. ಮೈಕ್ರೋಫೋನ್ ಚಿಹ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ. ಕಳುಹಿಸುವ ಮೊದಲು ಪರದೆಯಲ್ಲಿರುವ ಪದಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಏಕೆಂದರೆ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ತಪ್ಪುಗಳಾಗಬಹುದು."
            },
            {
                heading: "5. ನೆನಪಿಸುವಿಕೆಗಳನ್ನು ಹೊಂದಿಸುವುದು ಮತ್ತು ಗೌಪ್ಯತೆ ರಕ್ಷಿಸುವುದು",
                text: "ಡಿಜಿಟಲ್ ಸಹಾಯಕರು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಅಥವಾ ದೈನಂದಿನ ಕೆಲಸಗಳಿಗೆ ನೆನಪಿಸುವಿಕೆಗಳನ್ನು ಹೊಂದಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತಾರೆ. ಧ್ವನಿ ಸಾಧನಗಳ ಹತ್ತಿರ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN ಹೇಳಬೇಡಿ. ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
            }
        ],
        hi: [
            {
                heading: "4. वॉइस टाइपिंग का उपयोग",
                text: "वॉइस टाइपिंग से आप शब्द लिखने के बजाय बोल सकते हैं। माइक्रोफोन का चिन्ह चुनें और साफ बोलें। संदेश भेजने से पहले स्क्रीन पर लिखे शब्द जाँचें क्योंकि आवाज पहचानने में गलती हो सकती है।"
            },
            {
                heading: "5. रिमाइंडर सेट करना और गोपनीयता सुरक्षित रखना",
                text: "डिजिटल सहायक अपॉइंटमेंट और रोज़मर्रा के कामों के लिए रिमाइंडर लगा सकता है। आवाज से चलने वाले उपकरणों के पास पासवर्ड या PIN न बोलें। सहायक की गोपनीयता सेटिंग्स जाँचें।"
            }
        ]
    },

    9: {
        en: [
            {
                heading: "4. Checking Bank Statements Safely",
                text: "A bank statement shows money credited to and debited from an account. Check transactions regularly using your bank's official application, website or printed statement. If you notice a transaction you do not recognise, contact your bank immediately through verified channels."
            },
            {
                heading: "5. Safe ATM Habits",
                text: "Use an ATM in a well-lit and secure location. Keep your card and cash safely stored. Do not accept help from strangers while using an ATM. If the machine behaves unusually or your card is retained, contact your bank using its official number."
            }
        ],
        kn: [
            {
                heading: "4. ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸುವುದು",
                text: "ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಖಾತೆಗೆ ಬಂದ ಮತ್ತು ಖಾತೆಯಿಂದ ಕಡಿತವಾದ ಹಣದ ವಿವರಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ವಹಿವಾಟುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ನಿಮಗೆ ತಿಳಿಯದ ವಹಿವಾಟು ಕಂಡುಬಂದರೆ ಪರಿಶೀಲಿಸಿದ ಮಾರ್ಗದ ಮೂಲಕ ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ."
            },
            {
                heading: "5. ಸುರಕ್ಷಿತ ATM ಅಭ್ಯಾಸಗಳು",
                text: "ಬೆಳಕು ಇರುವ ಸುರಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿರುವ ATM ಬಳಸಿ. ಕಾರ್ಡ್ ಮತ್ತು ಹಣವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ATM ಬಳಸುವಾಗ ಅಪರಿಚಿತರ ಸಹಾಯ ಸ್ವೀಕರಿಸಬೇಡಿ. ಯಂತ್ರದಲ್ಲಿ ಸಮಸ್ಯೆ ಕಂಡುಬಂದರೆ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ."
            }
        ],
        hi: [
            {
                heading: "4. बैंक स्टेटमेंट सुरक्षित रूप से जाँचना",
                text: "बैंक स्टेटमेंट खाते में जमा और निकाली गई राशि का विवरण दिखाता है। बैंक के आधिकारिक ऐप या वेबसाइट से लेन-देन जाँचें। यदि कोई अनजान लेन-देन दिखे तो सत्यापित माध्यम से तुरंत बैंक से संपर्क करें।"
            },
            {
                heading: "5. सुरक्षित ATM आदतें",
                text: "रोशनी वाली सुरक्षित जगह पर ATM का उपयोग करें। अपना कार्ड और नकदी सुरक्षित रखें। ATM इस्तेमाल करते समय अनजान लोगों की मदद स्वीकार न करें। मशीन में समस्या होने पर बैंक के आधिकारिक नंबर पर संपर्क करें।"
            }
        ]
    },

    10: {
        en: [
            {
                heading: "4. Preparing for an Online Doctor Consultation",
                text: "Before an online consultation, write down your symptoms, questions and current medicines. Choose a quiet place with a stable internet connection. Keep relevant reports ready, but share them only through the verified healthcare service being used."
            },
            {
                heading: "5. Protecting Health Information",
                text: "Medical reports and prescriptions contain private information. Do not post them in public groups or send them to unknown contacts. Check that the healthcare provider is genuine. If you have an emergency or need physical examination, seek appropriate in-person medical care."
            }
        ],
        kn: [
            {
                heading: "4. ಆನ್‌ಲೈನ್ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗೆ ಸಿದ್ಧರಾಗುವುದು",
                text: "ಸಮಾಲೋಚನೆಗೂ ಮೊದಲು ನಿಮ್ಮ ಲಕ್ಷಣಗಳು, ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಬಳಸುತ್ತಿರುವ ಔಷಧಿಗಳ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ. ಉತ್ತಮ ಇಂಟರ್ನೆಟ್ ಇರುವ ಶಾಂತ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಸಂಬಂಧಿತ ವರದಿಗಳನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿದ ಆರೋಗ್ಯ ಸೇವೆಯ ಮೂಲಕ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಿ."
            },
            {
                heading: "5. ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸುವುದು",
                text: "ವೈದ್ಯಕೀಯ ವರದಿ ಮತ್ತು ಔಷಧ ಚೀಟಿಗಳಲ್ಲಿ ಖಾಸಗಿ ಮಾಹಿತಿ ಇರುತ್ತದೆ. ಅವುಗಳನ್ನು ಸಾರ್ವಜನಿಕ ಗುಂಪುಗಳಲ್ಲಿ ಅಥವಾ ಅಪರಿಚಿತರಿಗೆ ಕಳುಹಿಸಬೇಡಿ. ಆರೋಗ್ಯ ಸೇವೆ ನಿಜವಾದುದೇ ಎಂದು ಪರಿಶೀಲಿಸಿ. ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಸೂಕ್ತ ನೇರ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ."
            }
        ],
        hi: [
            {
                heading: "4. ऑनलाइन डॉक्टर परामर्श की तैयारी",
                text: "परामर्श से पहले अपने लक्षण, प्रश्न और वर्तमान दवाओं की सूची लिखें। स्थिर इंटरनेट वाले शांत स्थान पर बैठें। जरूरी रिपोर्ट तैयार रखें और उन्हें केवल सत्यापित स्वास्थ्य सेवा के माध्यम से साझा करें।"
            },
            {
                heading: "5. स्वास्थ्य जानकारी की सुरक्षा",
                text: "मेडिकल रिपोर्ट और पर्चियों में निजी जानकारी होती है। उन्हें सार्वजनिक समूहों या अनजान लोगों को न भेजें। स्वास्थ्य सेवा की विश्वसनीयता जाँचें। आपातकाल में उचित प्रत्यक्ष चिकित्सा सहायता लें।"
            }
        ]
    },

    11: {
        en: [
            {
                heading: "4. Managing WhatsApp Privacy Settings",
                text: "Open WhatsApp Settings and select Privacy. Review who can see your profile photo, About information, status and last seen. Choose settings that suit your comfort. You do not have to make personal information visible to everyone."
            },
            {
                heading: "5. Blocking and Reporting Suspicious Contacts",
                text: "If an unknown person sends unwanted or suspicious messages, do not share personal information. You can block the contact and report it through WhatsApp's available options. Be careful with unknown groups, unexpected attachments and requests to forward messages."
            }
        ],
        kn: [
            {
                heading: "4. WhatsApp ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು",
                text: "WhatsApp Settings ತೆರೆಯಿರಿ ಮತ್ತು Privacy ಆಯ್ಕೆಮಾಡಿ. ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಫೋಟೋ, About ಮಾಹಿತಿ, Status ಮತ್ತು Last Seen ಅನ್ನು ಯಾರು ನೋಡಬಹುದು ಎಂಬುದನ್ನು ಪರಿಶೀಲಿಸಿ. ನಿಮಗೆ ಅನುಕೂಲವಾದ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ."
            },
            {
                heading: "5. ಅನುಮಾನಾಸ್ಪದ ಸಂಪರ್ಕಗಳನ್ನು ನಿರ್ಬಂಧಿಸುವುದು ಮತ್ತು ವರದಿ ಮಾಡುವುದು",
                text: "ಅಪರಿಚಿತರು ಅನಗತ್ಯ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಕಳುಹಿಸಿದರೆ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. WhatsApp ಮೂಲಕ ಆ ಸಂಪರ್ಕವನ್ನು Block ಅಥವಾ Report ಮಾಡಬಹುದು. ಅಪರಿಚಿತ ಗುಂಪುಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ."
            }
        ],
        hi: [
            {
                heading: "4. WhatsApp गोपनीयता सेटिंग्स संभालना",
                text: "WhatsApp Settings खोलें और Privacy चुनें। जाँचें कि आपकी प्रोफाइल फोटो, About जानकारी, Status और Last Seen कौन देख सकता है। अपनी सुविधा के अनुसार सेटिंग चुनें। निजी जानकारी सभी को दिखाना जरूरी नहीं है।"
            },
            {
                heading: "5. संदिग्ध संपर्कों को ब्लॉक और रिपोर्ट करना",
                text: "यदि कोई अनजान व्यक्ति अवांछित या संदिग्ध संदेश भेजता है, तो निजी जानकारी साझा न करें। WhatsApp के विकल्पों से उस संपर्क को Block या Report कर सकते हैं। अनजान समूहों और फाइलों से सावधान रहें।"
            }
        ]
    },

    12: {
        en: [
            {
                heading: "4. What to Do After Suspecting Digital Fraud",
                text: "Stop communicating with the suspicious person. Do not share more information or approve further requests. Contact your bank or payment service through its official channels if a financial account may be affected. Save relevant transaction information and messages for reporting."
            },
            {
                heading: "5. Building Safe Digital Habits Every Day",
                text: "Pause before clicking links, verify information before sharing it, keep your phone updated and use screen locks. Never share passwords, PINs or OTPs. Ask a trusted person for help when unsure. Learning and practising these habits regularly makes digital activities safer."
            }
        ],
        kn: [
            {
                heading: "4. ಡಿಜಿಟಲ್ ವಂಚನೆಯ ಅನುಮಾನ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?",
                text: "ಅನುಮಾನಾಸ್ಪದ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಸಂವಹನ ನಿಲ್ಲಿಸಿ. ಹೆಚ್ಚಿನ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ ಅಥವಾ ಹೊಸ ವಿನಂತಿಗಳನ್ನು ಅನುಮೋದಿಸಬೇಡಿ. ಹಣಕಾಸಿನ ಖಾತೆಗೆ ಅಪಾಯವಿದ್ದರೆ ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ವರದಿಗಾಗಿ ಸಂಬಂಧಿತ ಸಂದೇಶ ಮತ್ತು ವಹಿವಾಟಿನ ಮಾಹಿತಿಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ."
            },
            {
                heading: "5. ಪ್ರತಿದಿನ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಅಭ್ಯಾಸಗಳನ್ನು ಬೆಳೆಸುವುದು",
                text: "ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ನಿಲ್ಲಿಸಿ, ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ, ಫೋನ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ ಮತ್ತು ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಬಳಸಿ. ಪಾಸ್‌ವರ್ಡ್, PIN ಅಥವಾ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅನುಮಾನವಿದ್ದರೆ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯ ಸಹಾಯ ಪಡೆಯಿರಿ."
            }
        ],
        hi: [
            {
                heading: "4. डिजिटल धोखाधड़ी का संदेह होने पर क्या करें?",
                text: "संदिग्ध व्यक्ति से बातचीत रोक दें। अधिक जानकारी साझा न करें और आगे के अनुरोध स्वीकार न करें। यदि बैंक खाते पर असर पड़ सकता है, तो आधिकारिक माध्यम से बैंक या भुगतान सेवा से संपर्क करें। शिकायत के लिए जरूरी संदेश और लेन-देन की जानकारी सुरक्षित रखें।"
            },
            {
                heading: "5. रोज़ सुरक्षित डिजिटल आदतें अपनाना",
                text: "लिंक खोलने से पहले रुकें, जानकारी साझा करने से पहले जाँचें, फोन अपडेट रखें और स्क्रीन लॉक लगाएँ। पासवर्ड, PIN या OTP साझा न करें। संदेह होने पर भरोसेमंद व्यक्ति से मदद लें। नियमित अभ्यास से डिजिटल गतिविधियाँ अधिक सुरक्षित बनती हैं।"
            }
        ]
    }
};

/* Append additional topics without removing existing content. */
lessons.forEach(lesson => {
    const additions = extraLessonTopics[lesson.id];

    if (!additions) return;

    ["en", "kn", "hi"].forEach(language => {
        if (!Array.isArray(lesson.body[language])) {
            lesson.body[language] = [];
        }

        lesson.body[language].push(...additions[language]);
    });
});


    function getLanguage() {
        const language = window.DigiSaathi?.language ||
            localStorage.getItem("digisaathi_language") ||
            "en";

        return ["en", "kn", "hi"].includes(language) ? language : "en";
    }

    function textFor(value, language) {
        if (value && typeof value === "object" && !Array.isArray(value)) {
            return value[language] || value.en || "";
        }

        return value ?? "";
    }

    function getLessonId() {
        const params = new URLSearchParams(window.location.search);
        const id = Number(params.get("id") || 1);

        return Number.isInteger(id) && id >= 1 && id <= TOTAL_LESSONS
            ? id
            : 1;
    }

    function getLocalProgress() {
        try {
            const saved = JSON.parse(
                localStorage.getItem("digisaathi_local_progress") || "{}"
            );

            return {
                completed: Array.isArray(saved.completed) ? saved.completed : [],
                points: Number(saved.points) || 0
            };
        } catch {
            return {
                completed: [],
                points: 0
            };
        }
    }

    function saveLocalProgress(progress) {
        localStorage.setItem(
            "digisaathi_local_progress",
            JSON.stringify(progress)
        );
    }


async function syncProgressToServer(lessonId) {
    try {
        if (!window.DigiSaathi?.apiRequest) {
            console.warn("DigiSaathi API is not ready.");
            return;
        }

        if (
            !Number.isInteger(lessonId) ||
            lessonId < 1 ||
            lessonId > 12
        ) {
            console.warn("Invalid lesson ID.");
            return;
        }

        const response = await window.DigiSaathi.apiRequest(
            "/api/progress/sync",
            {
                method: "POST",
                body: {
                    lessonId: lessonId
                }
            }
        );

        console.log(
            "DigiSaathi progress synchronized:",
            response.progress
        );

        return response;

    } catch (error) {
        console.warn(
            "Progress synchronization failed:",
            error.message
        );
    }
}


    function markLessonCompleted(id) {
        const progress = getLocalProgress();

        if (!progress.completed.includes(id)) {
            progress.completed.push(id);
            progress.points += POINTS_PER_LESSON;
            saveLocalProgress(progress);
            return true;
        }

        return false;
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function renderLesson(lesson, language) {
        document.title =
            textFor(lesson.title, language) + " - DigiSaathi";

        document.getElementById("lessonNumber").textContent =
            `Lesson ${lesson.id} of ${TOTAL_LESSONS}`;

        document.getElementById("lessonTitle").textContent =
            textFor(lesson.title, language);

        document.getElementById("lessonDescription").textContent =
            textFor(lesson.description, language);

        const objectives = document.getElementById("lessonObjectives");
        objectives.replaceChildren();

        textFor(lesson.objectives, language).forEach(item => {
            objectives.appendChild(createElement("p", "", "✓ " + item));
        });

        const body = document.getElementById("lessonBody");
        body.replaceChildren();

        textFor(lesson.body, language).forEach(section => {
            const article = createElement("article", "lesson-content-block");

            article.appendChild(createElement("h3", "", section.heading));
            article.appendChild(createElement("p", "", section.text));

            body.appendChild(article);
        });

        const keyPoints = document.getElementById("lessonKeyPoints");
        keyPoints.replaceChildren();

        textFor(lesson.keyPoints, language).forEach(point => {
            keyPoints.appendChild(createElement("li", "", point));
        });

        document.getElementById("lessonExample").textContent =
            textFor(lesson.example, language);

        renderQuiz(lesson, language);
        updateProgress(lesson.id);
        setupLessonNavigation(lesson.id);
    }

    function renderQuiz(lesson, language) {
        const container = document.getElementById("quizQuestions");
        container.replaceChildren();

        lesson.questions.forEach((question, index) => {
            const questionBox = createElement("fieldset", "quiz-question");

            questionBox.appendChild(
                createElement(
                    "legend",
                    "",
                    `${index + 1}. ${textFor(question.question, language)}`
                )
            );

            question.options[language].forEach((option, optionIndex) => {
                const label = createElement("label", "quiz-option");

                const input = document.createElement("input");
                input.type = "radio";
                input.name = `question${index}`;
                input.value = optionIndex;
                input.required = true;

                label.appendChild(input);
                label.appendChild(document.createTextNode(" " + option));

                questionBox.appendChild(label);
            });

            container.appendChild(questionBox);
        });

        const form = document.getElementById("lessonQuizForm");
        form.dataset.lessonId = lesson.id;

        document.getElementById("quizResult").hidden = true;
        document.getElementById("lessonCompletionMessage").hidden = true;

        const submitButton = document.getElementById("submitQuiz");
        submitButton.disabled = false;
        submitButton.textContent = "Submit Quiz";
    }

    function updateProgress(currentId) {
        const progress = getLocalProgress();
        const completedCount = progress.completed.length;
        const percentage = Math.round(
            (completedCount / TOTAL_LESSONS) * 100
        );

        const bar = document.getElementById("lessonProgressBar");
        bar.style.width = percentage + "%";

        const container = document.getElementById(
            "lessonProgressContainer"
        );

        container.setAttribute("aria-valuenow", percentage);

        document.getElementById("lessonProgressText").textContent =
            `${completedCount} / ${TOTAL_LESSONS} lessons completed (${percentage}%)`;

        document.getElementById("lessonCompletionStatus").textContent =
            progress.completed.includes(currentId)
                ? "Completed"
                : "Not completed";
    }

    function setupLessonNavigation(id) {
        const previous = document.getElementById("previousLesson");
        const next = document.getElementById("nextLesson");

        previous.disabled = id === 1;
        next.disabled = id === TOTAL_LESSONS;

        previous.onclick = () => {
            if (id > 1) {
                window.location.href = `/lesson.html?id=${id - 1}`;
            }
        };

        next.onclick = () => {
            if (id < TOTAL_LESSONS) {
                window.location.href = `/lesson.html?id=${id + 1}`;
            }
        };
    }

    function handleQuizSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const lessonId = Number(form.dataset.lessonId);
        const lesson = lessons.find(item => item.id === lessonId);

        if (!lesson) return;

        const language = getLanguage();
        let score = 0;

        for (let i = 0; i < lesson.questions.length; i++) {
            const selected = form.querySelector(
                `input[name="question${i}"]:checked`
            );

            if (!selected) {
                window.DigiSaathi?.showMessage?.(
                    "Please answer every question.",
                    "error"
                );
                return;
            }

            if (Number(selected.value) === lesson.questions[i].answer) {
                score++;
            }
        }

        const passed = score >= PASS_MARK;

        const result = document.getElementById("quizResult");
        result.hidden = false;

        document.getElementById("quizResultTitle").textContent =
            passed
                ? ({ en: "Congratulations!", kn: "ಅಭಿನಂದನೆಗಳು!", hi: "बधाई हो!" }[language])
                : ({ en: "Keep Practising!", kn: "ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ!", hi: "अभ्यास जारी रखें!" }[language]);

        document.getElementById("quizScore").textContent =
            `${score} / ${lesson.questions.length}`;

        document.getElementById("quizFeedback").textContent =
            passed
                ? ({
                    en: "You passed this quiz.",
                    kn: "ನೀವು ಈ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾಗಿದ್ದೀರಿ.",
                    hi: "आप इस प्रश्नोत्तरी में सफल हुए।"
                }[language])
                : ({
                    en: "You need at least 2 correct answers. Review the lesson and try again.",
                    kn: "ಕನಿಷ್ಠ 2 ಸರಿಯಾದ ಉತ್ತರಗಳು ಬೇಕು. ಪಾಠವನ್ನು ಮತ್ತೆ ಓದಿ ಪ್ರಯತ್ನಿಸಿ.",
                    hi: "कम से कम 2 सही उत्तर चाहिए। पाठ दोबारा पढ़ें और फिर कोशिश करें।"
                }[language]);

        if (passed) {
            const newlyCompleted = markLessonCompleted(lessonId);
            syncProgressToServer(lessonId);

            const completion = document.getElementById(
                "lessonCompletionMessage"
            );

            completion.hidden = false;

            document.getElementById("lessonPoints").textContent =
                newlyCompleted
                    ? `You earned ${POINTS_PER_LESSON} points!`
                    : "You have already earned points for this lesson.";

            document.getElementById("submitQuiz").disabled = true;

            updateProgress(lessonId);
        }

        result.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function initializeLesson() {
        const lessonId = getLessonId();
        const lesson = lessons.find(item => item.id === lessonId);

        if (!lesson) return;

        renderLesson(lesson, getLanguage());

        const form = document.getElementById("lessonQuizForm");

        form.addEventListener("submit", handleQuizSubmit);

        document.addEventListener("digisaathi:languageChanged", () => {
            renderLesson(lesson, getLanguage());
        });
    }

    window.DigiSaathiLessons = {
        getLocalProgress,
        markLessonCompleted,
        getLessons: () => lessons
    };

    document.addEventListener("DOMContentLoaded", initializeLesson);

})();
