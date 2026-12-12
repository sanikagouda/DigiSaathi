
(() => {
    "use strict";

    // DigiSaathi UPI simulator.
    // This is a fictional, offline learning activity only.

    const STARTING_BALANCE = 5000;
    const DEMO_PIN = "1234";
    const STORAGE_KEY = "digisaathi_demo_wallet";

    let wallet = {
        balance: STARTING_BALANCE,
        transactions: []
    };

    let enteredPin = "";
    let pendingAmount = 0;
    let paymentPending = false;
    let currentLanguage = "en";

    const elements = {};

    const translations = {
        en: {
            bannerTitle: "SIMULATION ENVIRONMENT:",
            bannerText: "Never enter real Bank PINs, OTPs or passwords.",
            home: "Home",
            dashboard: "Dashboard",
            lessons: "Lessons",
            upiSimulator: "UPI Simulator",
            scamChecker: "Scam Checker",
            videos: "Videos",
            family: "Family",
            resetFont: "Reset",
            highContrast: "High Contrast",
            readAloud: "🔊 Read Aloud",
            stopReading: "⏹ Stop",
            voiceNavigation: "🎤 Voice Navigation",
            selectLanguage: "Select Language:",
            pageTitle: "UPI Payment Safety Simulator",
            heroDescription: "Learn how a digital payment works through a fictional practice environment.",
            heroSubDescription: "Practise selecting an amount, using the demo keypad and understanding payment receipts.",
            safetyTitle: "Important Safety Notice",
            safetyDescription: "This is a learning simulator created by DigiSaathi. It is not connected to any bank, UPI application or real payment network.",
            safety1: "Only fictional demo money is used.",
            safety2: "Never enter your real UPI PIN here.",
            safety3: "Never share your actual OTP or banking password.",
            safety4: "All practice transactions remain local to this demo.",
            practiceTitle: "Practice Your UPI Payment",
            walletTitle: "Demo Wallet",
            walletDescription: "Fictional practice balance",
            availableBalance: "Available Demo Balance",
            demoOnly: "DEMO WALLET ONLY",
            resetWalletButton: "Reset Demo Balance",
            shopTitle: "Practice Shop",
            storeName: "DigiSaathi Practice Store",
            fictionalPurchase: "Fictional learning purchase",
            practiceAmount: "Practice amount: ₹100",
            amountDescription: "Select the practice amount below. You can choose a different amount for this demonstration.",
            amountLabel: "Payment Amount (₹)",
            amountPlaceholder: "Enter demo amount",
            continuePayment: "Continue to Demo Payment",
            pinTitle: "Demo PIN Verification",
            pinDescription: "This keypad is only for the DigiSaathi practice simulator.",
            pinWarning: "Never enter your real UPI PIN.",
            pinInstruction: "For this fictional exercise only, the simulator accepts the fixed practice PIN 1234.",
            demoPinLabel: "Demo PIN",
            pinPlaceholder: "Enter 4-digit demo PIN",
            clear: "Clear",
            confirmPayment: "Confirm Demo Payment",
            cancel: "Cancel",
            receiptTitle: "Demo Payment Receipt",
            paymentSuccess: "Practice Payment Successful",
            transactionType: "Transaction Type:",
            demoTransaction: "Demo transaction",
            storeLabel: "Store:",
            remainingBalance: "Remaining Demo Balance:",
            transactionId: "Transaction ID:",
            paymentStatus: "Payment Status:",
            simulationCompleted: "Completed in simulation",
            printReceipt: "Print Receipt",
            newPayment: "Practise Another Payment",
            historyTitle: "Practice Transaction History",
            historyDescription: "This section shows transactions made in the current demo session.",
            emptyHistory: "No practice transactions yet.",
            tipsTitle: "Important UPI Safety Tips",
            tip1Title: "1. Protect Your UPI PIN",
            tip1Description: "Never share your UPI PIN with anyone. A genuine bank representative will not ask you to reveal it.",
            tip2Title: "2. Understand QR Codes",
            tip2Description: "Scanning a QR code to make a payment is different from receiving money. Check the details before approving.",
            tip3Title: "3. Check Payment Requests",
            tip3Description: "Do not approve an unexpected payment request. Verify who sent it and why.",
            tip4Title: "4. Verify Every Transaction",
            tip4Description: "Check the recipient and amount carefully before approving a real payment.",
            continueTitle: "Continue Your Digital Safety Journey",
            backLessons: "Back to Lessons",
            tryScamChecker: "Try Scam Checker",
            footerTagline: "Learn Digital Skills. Stay Safe. Stay Connected.",
            copyright: "© 2026 DigiSaathi Digital Literacy Academy.",
            resetConfirm: "Reset your practice wallet to ₹5,000 and clear its demo transaction history?",
            resetSuccess: "Practice wallet reset successfully to ₹5,000.",
            invalidAmount: "Please enter a valid positive whole-number demo amount.",
            insufficientBalance: "Insufficient demo wallet balance. Reset the simulator to practise again.",
            maximumAmount: "The maximum practice payment is ₹5,000.",
            paymentStarted: "Practice payment started. Use only the on-screen demo keypad.",
            enterPin: "Please enter the four-digit demo PIN using the keypad.",
            wrongPin: "Incorrect demo PIN. The practice PIN is 1234. Never use your real bank PIN in this simulator.",
            paymentSuccessMessage: "Practice payment successful! No real money was transferred.",
            paymentCancelled: "Practice payment cancelled.",
            balanceChanged: "The demo balance has changed. Please start again.",
            historySuccess: "Practice Successful",
            confirmReset: "Reset wallet",
            transaction: "Transaction",
            noMoney: "This is a simulation. No real money was transferred."
        },

        kn: {
            bannerTitle: "ಅಭ್ಯಾಸದ ವಾತಾವರಣ:",
            bannerText: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಬೇಡಿ.",
            home: "ಮುಖಪುಟ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            lessons: "ಪಾಠಗಳು",
            upiSimulator: "UPI ಅಭ್ಯಾಸ",
            scamChecker: "ಮೋಸ ಪರಿಶೀಲನೆ",
            videos: "ವೀಡಿಯೊಗಳು",
            family: "ಕುಟುಂಬ",
            resetFont: "ಮರುಹೊಂದಿಸಿ",
            highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            readAloud: "🔊 ಓದಿ",
            stopReading: "⏹ ನಿಲ್ಲಿಸಿ",
            voiceNavigation: "🎤 ಧ್ವನಿ ನ್ಯಾವಿಗೇಶನ್",
            selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
            pageTitle: "UPI ಪಾವತಿ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ",
            heroDescription: "ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸದ ಮೂಲಕ ಡಿಜಿಟಲ್ ಪಾವತಿ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಕಲಿಯಿರಿ.",
            heroSubDescription: "ಮೊತ್ತವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಭ್ಯಾಸ ಕೀಪ್ಯಾಡ್ ಬಳಸಿ ಮತ್ತು ಪಾವತಿ ರಸೀದಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
            safetyTitle: "ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ಸೂಚನೆ",
            safetyDescription: "ಇದು ಡಿಜಿಸಾಥಿ ರಚಿಸಿರುವ ಕಲಿಕಾ ಅಭ್ಯಾಸವಾಗಿದೆ. ಇದು ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಅಥವಾ ನೈಜ ಪಾವತಿ ವ್ಯವಸ್ಥೆಗೆ ಸಂಪರ್ಕ ಹೊಂದಿಲ್ಲ.",
            safety1: "ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸದ ಹಣವನ್ನು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.",
            safety2: "ನಿಮ್ಮ ನಿಜವಾದ UPI PIN ಅನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬೇಡಿ.",
            safety3: "ನಿಮ್ಮ ನಿಜವಾದ OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
            safety4: "ಎಲ್ಲಾ ಅಭ್ಯಾಸ ವಹಿವಾಟುಗಳು ಈ ಪ್ರದರ್ಶನಕ್ಕೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿವೆ.",
            practiceTitle: "UPI ಪಾವತಿಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ",
            walletTitle: "ಅಭ್ಯಾಸ ವಾಲೆಟ್",
            walletDescription: "ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸದ ಬಾಕಿ",
            availableBalance: "ಲಭ್ಯವಿರುವ ಅಭ್ಯಾಸದ ಹಣ",
            demoOnly: "ಅಭ್ಯಾಸ ವಾಲೆಟ್ ಮಾತ್ರ",
            resetWalletButton: "ಅಭ್ಯಾಸದ ಹಣ ಮರುಹೊಂದಿಸಿ",
            shopTitle: "ಅಭ್ಯಾಸ ಅಂಗಡಿ",
            storeName: "ಡಿಜಿಸಾಥಿ ಅಭ್ಯಾಸ ಅಂಗಡಿ",
            fictionalPurchase: "ಕಾಲ್ಪನಿಕ ಕಲಿಕಾ ಖರೀದಿ",
            practiceAmount: "ಅಭ್ಯಾಸದ ಮೊತ್ತ: ₹100",
            amountDescription: "ಕೆಳಗೆ ಅಭ್ಯಾಸದ ಮೊತ್ತವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಬೇರೆ ಮೊತ್ತವನ್ನೂ ಆಯ್ಕೆ ಮಾಡಬಹುದು.",
            amountLabel: "ಪಾವತಿ ಮೊತ್ತ (₹)",
            amountPlaceholder: "ಅಭ್ಯಾಸದ ಮೊತ್ತ ನಮೂದಿಸಿ",
            continuePayment: "ಅಭ್ಯಾಸ ಪಾವತಿಗೆ ಮುಂದುವರಿಯಿರಿ",
            pinTitle: "ಅಭ್ಯಾಸ PIN ಪರಿಶೀಲನೆ",
            pinDescription: "ಈ ಕೀಪ್ಯಾಡ್ ಡಿಜಿಸಾಥಿ ಅಭ್ಯಾಸಕ್ಕಾಗಿ ಮಾತ್ರ.",
            pinWarning: "ನಿಮ್ಮ ನಿಜವಾದ UPI PIN ನಮೂದಿಸಬೇಡಿ.",
            pinInstruction: "ಈ ಕಾಲ್ಪನಿಕ ಅಭ್ಯಾಸಕ್ಕಾಗಿ ಮಾತ್ರ 1234 ಎಂಬ ಅಭ್ಯಾಸ PIN ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ.",
            demoPinLabel: "ಅಭ್ಯಾಸ PIN",
            pinPlaceholder: "4 ಅಂಕಿಯ ಅಭ್ಯಾಸ PIN ನಮೂದಿಸಿ",
            clear: "ಅಳಿಸಿ",
            confirmPayment: "ಅಭ್ಯಾಸ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸಿ",
            cancel: "ರದ್ದುಮಾಡಿ",
            receiptTitle: "ಅಭ್ಯಾಸ ಪಾವತಿ ರಸೀದಿ",
            paymentSuccess: "ಅಭ್ಯಾಸ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ",
            transactionType: "ವಹಿವಾಟಿನ ಪ್ರಕಾರ:",
            demoTransaction: "ಅಭ್ಯಾಸ ವಹಿವಾಟು",
            storeLabel: "ಅಂಗಡಿ:",
            remainingBalance: "ಉಳಿದ ಅಭ್ಯಾಸದ ಹಣ:",
            transactionId: "ವಹಿವಾಟು ಸಂಖ್ಯೆ:",
            paymentStatus: "ಪಾವತಿ ಸ್ಥಿತಿ:",
            simulationCompleted: "ಅಭ್ಯಾಸದಲ್ಲಿ ಪೂರ್ಣಗೊಂಡಿದೆ",
            printReceipt: "ರಸೀದಿ ಮುದ್ರಿಸಿ",
            newPayment: "ಮತ್ತೊಂದು ಪಾವತಿ ಅಭ್ಯಾಸ ಮಾಡಿ",
            historyTitle: "ಅಭ್ಯಾಸ ವಹಿವಾಟಿನ ಇತಿಹಾಸ",
            historyDescription: "ಈ ಅಭ್ಯಾಸದಲ್ಲಿ ಮಾಡಿದ ವಹಿವಾಟುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
            emptyHistory: "ಇನ್ನೂ ಯಾವುದೇ ಅಭ್ಯಾಸ ವಹಿವಾಟುಗಳಿಲ್ಲ.",
            tipsTitle: "ಪ್ರಮುಖ UPI ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
            tip1Title: "1. ನಿಮ್ಮ UPI PIN ರಕ್ಷಿಸಿ",
            tip1Description: "ನಿಮ್ಮ UPI PIN ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಪ್ರತಿನಿಧಿ ಅದನ್ನು ಕೇಳುವುದಿಲ್ಲ.",
            tip2Title: "2. QR ಕೋಡ್‌ಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
            tip2Description: "ಪಾವತಿ ಮಾಡಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು ಹಣ ಸ್ವೀಕರಿಸುವುದಕ್ಕಿಂತ ಭಿನ್ನವಾಗಿದೆ. ದೃಢೀಕರಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
            tip3Title: "3. ಪಾವತಿ ವಿನಂತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
            tip3Description: "ಅನಿರೀಕ್ಷಿತ ಪಾವತಿ ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ. ಯಾರು ಕಳುಹಿಸಿದ್ದಾರೆ ಮತ್ತು ಏಕೆ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
            tip4Title: "4. ಪ್ರತಿ ವಹಿವಾಟನ್ನು ಪರಿಶೀಲಿಸಿ",
            tip4Description: "ನೈಜ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರು ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ.",
            continueTitle: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಪ್ರಯಾಣ ಮುಂದುವರಿಸಿ",
            backLessons: "ಪಾಠಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
            tryScamChecker: "ಮೋಸ ಪರಿಶೀಲಕ ಬಳಸಿ",
            footerTagline: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯ ಕಲಿಯಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ.",
            copyright: "© 2026 ಡಿಜಿಸಾಥಿ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಅಕಾಡೆಮಿ.",
            resetConfirm: "ಅಭ್ಯಾಸದ ವಾಲೆಟ್ ಅನ್ನು ₹5,000ಕ್ಕೆ ಮರುಹೊಂದಿಸಿ ಮತ್ತು ಇತಿಹಾಸವನ್ನು ಅಳಿಸಬೇಕೇ?",
            resetSuccess: "ಅಭ್ಯಾಸದ ವಾಲೆಟ್ ₹5,000ಕ್ಕೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ.",
            invalidAmount: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಧನಾತ್ಮಕ ಪೂರ್ಣಾಂಕವನ್ನು ನಮೂದಿಸಿ.",
            insufficientBalance: "ಅಭ್ಯಾಸದ ಹಣ ಸಾಕಾಗುವುದಿಲ್ಲ. ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಲು ವಾಲೆಟ್ ಮರುಹೊಂದಿಸಿ.",
            maximumAmount: "ಗರಿಷ್ಠ ಅಭ್ಯಾಸ ಪಾವತಿ ₹5,000.",
            paymentStarted: "ಅಭ್ಯಾಸ ಪಾವತಿ ಪ್ರಾರಂಭವಾಗಿದೆ. ಪರದೆಯ ಕೀಪ್ಯಾಡ್ ಮಾತ್ರ ಬಳಸಿ.",
            enterPin: "ದಯವಿಟ್ಟು ಕೀಪ್ಯಾಡ್ ಬಳಸಿ ನಾಲ್ಕು ಅಂಕಿಯ PIN ನಮೂದಿಸಿ.",
            wrongPin: "ತಪ್ಪಾದ ಅಭ್ಯಾಸ PIN. ಅಭ್ಯಾಸ PIN 1234. ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN ಬಳಸಬೇಡಿ.",
            paymentSuccessMessage: "ಅಭ್ಯಾಸ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಜವಾದ ಹಣ ವರ್ಗಾವಣೆಯಾಗಿಲ್ಲ.",
            paymentCancelled: "ಅಭ್ಯಾಸ ಪಾವತಿ ರದ್ದಾಗಿದೆ.",
            balanceChanged: "ಅಭ್ಯಾಸದ ಹಣ ಬದಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ.",
            historySuccess: "ಅಭ್ಯಾಸ ಯಶಸ್ವಿಯಾಗಿದೆ",
            confirmReset: "ವಾಲೆಟ್ ಮರುಹೊಂದಿಸಿ",
            transaction: "ವಹಿವಾಟು",
            noMoney: "ಇದು ಅಭ್ಯಾಸ ಮಾತ್ರ. ನಿಜವಾದ ಹಣ ವರ್ಗಾವಣೆಯಾಗಿಲ್ಲ."
        },

        hi: {
            bannerTitle: "अभ्यास का वातावरण:",
            bannerText: "असली बैंक PIN, OTP या पासवर्ड कभी दर्ज न करें।",
            home: "होम",
            dashboard: "डैशबोर्ड",
            lessons: "पाठ",
            upiSimulator: "UPI अभ्यास",
            scamChecker: "धोखाधड़ी जाँच",
            videos: "वीडियो",
            family: "परिवार",
            resetFont: "रीसेट",
            highContrast: "हाई कॉन्ट्रास्ट",
            readAloud: "🔊 पढ़कर सुनें",
            stopReading: "⏹ रोकें",
            voiceNavigation: "🎤 आवाज़ से नेविगेशन",
            selectLanguage: "भाषा चुनें:",
            pageTitle: "UPI भुगतान सुरक्षा अभ्यास",
            heroDescription: "काल्पनिक अभ्यास वातावरण के माध्यम से डिजिटल भुगतान करना सीखें।",
            heroSubDescription: "राशि चुनें, डेमो कीपैड का उपयोग करें और भुगतान रसीद को समझें।",
            safetyTitle: "महत्वपूर्ण सुरक्षा सूचना",
            safetyDescription: "यह DigiSaathi द्वारा बनाया गया एक शिक्षण अभ्यास है। यह किसी बैंक या वास्तविक भुगतान नेटवर्क से जुड़ा नहीं है।",
            safety1: "केवल काल्पनिक अभ्यास राशि का उपयोग होता है।",
            safety2: "अपना असली UPI PIN यहाँ कभी न डालें।",
            safety3: "अपना असली OTP या बैंक पासवर्ड साझा न करें।",
            safety4: "सभी अभ्यास लेनदेन इसी डेमो तक सीमित हैं।",
            practiceTitle: "UPI भुगतान का अभ्यास करें",
            walletTitle: "डेमो वॉलेट",
            walletDescription: "काल्पनिक अभ्यास राशि",
            availableBalance: "उपलब्ध डेमो राशि",
            demoOnly: "केवल डेमो वॉलेट",
            resetWalletButton: "डेमो राशि रीसेट करें",
            shopTitle: "अभ्यास दुकान",
            storeName: "DigiSaathi अभ्यास स्टोर",
            fictionalPurchase: "काल्पनिक शिक्षण खरीद",
            practiceAmount: "अभ्यास राशि: ₹100",
            amountDescription: "नीचे अभ्यास राशि चुनें। आप इस प्रदर्शन के लिए दूसरी राशि भी चुन सकते हैं।",
            amountLabel: "भुगतान राशि (₹)",
            amountPlaceholder: "डेमो राशि दर्ज करें",
            continuePayment: "डेमो भुगतान जारी रखें",
            pinTitle: "डेमो PIN सत्यापन",
            pinDescription: "यह कीपैड केवल DigiSaathi अभ्यास के लिए है।",
            pinWarning: "अपना असली UPI PIN कभी दर्ज न करें।",
            pinInstruction: "इस काल्पनिक अभ्यास के लिए केवल 1234 डेमो PIN स्वीकार किया जाता है।",
            demoPinLabel: "डेमो PIN",
            pinPlaceholder: "4 अंकों का डेमो PIN दर्ज करें",
            clear: "साफ़ करें",
            confirmPayment: "डेमो भुगतान की पुष्टि करें",
            cancel: "रद्द करें",
            receiptTitle: "डेमो भुगतान रसीद",
            paymentSuccess: "अभ्यास भुगतान सफल हुआ",
            transactionType: "लेनदेन का प्रकार:",
            demoTransaction: "डेमो लेनदेन",
            storeLabel: "दुकान:",
            remainingBalance: "शेष डेमो राशि:",
            transactionId: "लेनदेन संख्या:",
            paymentStatus: "भुगतान स्थिति:",
            simulationCompleted: "अभ्यास में पूरा हुआ",
            printReceipt: "रसीद प्रिंट करें",
            newPayment: "दूसरे भुगतान का अभ्यास करें",
            historyTitle: "अभ्यास लेनदेन इतिहास",
            historyDescription: "इस अभ्यास सत्र में किए गए लेनदेन यहाँ दिखेंगे।",
            emptyHistory: "अभी कोई अभ्यास लेनदेन नहीं है।",
            tipsTitle: "महत्वपूर्ण UPI सुरक्षा सुझाव",
            tip1Title: "1. अपना UPI PIN सुरक्षित रखें",
            tip1Description: "अपना UPI PIN किसी के साथ साझा न करें। बैंक का असली प्रतिनिधि आपसे PIN नहीं माँगेगा।",
            tip2Title: "2. QR कोड समझें",
            tip2Description: "भुगतान करने के लिए QR कोड स्कैन करना पैसे प्राप्त करने से अलग है। पुष्टि करने से पहले विवरण जाँचें।",
            tip3Title: "3. भुगतान अनुरोध जाँचें",
            tip3Description: "अचानक आए भुगतान अनुरोध को स्वीकार न करें। भेजने वाले और कारण की पुष्टि करें।",
            tip4Title: "4. हर लेनदेन जाँचें",
            tip4Description: "वास्तविक भुगतान की पुष्टि करने से पहले प्राप्तकर्ता और राशि ध्यान से जाँचें।",
            continueTitle: "अपनी डिजिटल सुरक्षा यात्रा जारी रखें",
            backLessons: "पाठों पर वापस जाएँ",
            tryScamChecker: "धोखाधड़ी जाँचें",
            footerTagline: "डिजिटल कौशल सीखें। सुरक्षित रहें। जुड़े रहें।",
            copyright: "© 2026 DigiSaathi डिजिटल साक्षरता अकादमी।",
            resetConfirm: "डेमो वॉलेट को ₹5,000 पर रीसेट करके उसका अभ्यास इतिहास मिटाएँ?",
            resetSuccess: "डेमो वॉलेट सफलतापूर्वक ₹5,000 पर रीसेट हुआ।",
            invalidAmount: "कृपया सही धनात्मक पूर्ण संख्या दर्ज करें।",
            insufficientBalance: "डेमो वॉलेट में पर्याप्त राशि नहीं है। दोबारा अभ्यास करने के लिए रीसेट करें।",
            maximumAmount: "अधिकतम अभ्यास भुगतान ₹5,000 है।",
            paymentStarted: "अभ्यास भुगतान शुरू हुआ। केवल स्क्रीन पर दिए गए डेमो कीपैड का उपयोग करें।",
            enterPin: "कृपया कीपैड से चार अंकों का डेमो PIN दर्ज करें।",
            wrongPin: "गलत डेमो PIN। अभ्यास PIN 1234 है। अपना असली बैंक PIN कभी न डालें।",
            paymentSuccessMessage: "अभ्यास भुगतान सफल हुआ! कोई असली पैसा स्थानांतरित नहीं हुआ।",
            paymentCancelled: "अभ्यास भुगतान रद्द किया गया।",
            balanceChanged: "डेमो राशि बदल गई है। कृपया फिर से शुरू करें।",
            historySuccess: "अभ्यास सफल",
            confirmReset: "वॉलेट रीसेट करें",
            transaction: "लेनदेन",
            noMoney: "यह केवल अभ्यास है। कोई असली पैसा स्थानांतरित नहीं हुआ।"
        }
    };

    function t(key) {
        return translations[currentLanguage]?.[key]
            || translations.en[key]
            || key;
    }

    function getLanguage() {
        const selector = document.getElementById("languageSelect");
        const saved = localStorage.getItem("digisaathi_language");

        const language = selector?.value || saved || "en";

        return translations[language] ? language : "en";
    }

    function translatePage() {
        currentLanguage = getLanguage();

        document.documentElement.lang = currentLanguage;

        document.querySelectorAll("[data-upi]").forEach(element => {
            const key = element.dataset.upi;
            const value = t(key);

            if (value !== key) {
                element.textContent = value;
            }
        });

        document.querySelectorAll("[data-upi-placeholder]").forEach(element => {
            element.placeholder = t(element.dataset.upiPlaceholder);
        });

        // Rebuild dynamic content in the selected language.
        updateBalance();
        renderTransactionHistory();

        const keypadClear = document.querySelector('[data-action="clear"]');
        if (keypadClear) keypadClear.textContent = t("clear");
    }

    function getElements() {
        const ids = [
            "demoBalance", "resetWallet", "paymentAmount", "payButton",
            "pinSection", "demoPin", "demoKeypad", "confirmPayment",
            "cancelPayment", "upiMessage", "receiptSection",
            "receiptAmount", "receiptBalance", "receiptTransactionId",
            "printReceipt", "newPayment", "transactionHistory", "emptyHistory"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });

        const missing = ids.filter(id => !elements[id]);

        if (missing.length) {
            console.error("UPI simulator is missing HTML elements:", missing);
            return false;
        }

        return true;
    }

    function saveWallet() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));
        } catch (error) {
            console.warn("Unable to save demo wallet:", error);
        }
    }

    function loadWallet() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

            if (
                saved &&
                typeof saved.balance === "number" &&
                saved.balance >= 0 &&
                Array.isArray(saved.transactions)
            ) {
                wallet = {
                    balance: saved.balance,
                    transactions: saved.transactions
                };
            }
        } catch (error) {
            console.warn("Could not load demo wallet:", error);
        }

        updateBalance();
        renderTransactionHistory();
    }

    function formatMoney(amount) {
        return "₹" + Number(amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function updateBalance() {
        if (elements.demoBalance) {
            elements.demoBalance.textContent = formatMoney(wallet.balance);
        }
    }

    function showMessage(message, type = "info") {
        elements.upiMessage.textContent = message;
        elements.upiMessage.className = "app-message";
        elements.upiMessage.dataset.type = type;
        elements.upiMessage.hidden = false;
    }

    function clearMessage() {
        elements.upiMessage.textContent = "";
        elements.upiMessage.hidden = true;
    }

    function validateAmount() {
        const amount = Number(elements.paymentAmount.value);

        if (!Number.isFinite(amount) || amount <= 0 || !Number.isInteger(amount)) {
            showMessage(t("invalidAmount"), "error");
            return null;
        }

        if (amount > wallet.balance) {
            showMessage(t("insufficientBalance"), "error");
            return null;
        }

        if (amount > STARTING_BALANCE) {
            showMessage(t("maximumAmount"), "error");
            return null;
        }

        return amount;
    }

    function startPayment() {
        clearMessage();

        const amount = validateAmount();
        if (amount === null) return;

        pendingAmount = amount;
        enteredPin = "";
        paymentPending = true;

        elements.demoPin.value = "";
        elements.pinSection.hidden = false;
        elements.confirmPayment.disabled = false;

        showMessage(t("paymentStarted"), "info");

        elements.pinSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function updatePinDisplay() {
        elements.demoPin.value = "•".repeat(enteredPin.length);
    }

    function handleKeypadClick(event) {
        const button = event.target.closest("button");
        if (!button || !paymentPending) return;

        if (button.dataset.action === "clear") {
            enteredPin = "";
        } else if (button.dataset.action === "backspace") {
            enteredPin = enteredPin.slice(0, -1);
        } else if (/^[0-9]$/.test(button.dataset.key || "")) {
            if (enteredPin.length < 4) {
                enteredPin += button.dataset.key;
            }
        }

        updatePinDisplay();
    }

    function generateTransactionId() {
        return "DEMO-" + Date.now().toString(36).toUpperCase()
            + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    }

    function confirmPayment() {
        if (!paymentPending) return;

        if (enteredPin.length !== 4) {
            showMessage(t("enterPin"), "error");
            return;
        }

        if (enteredPin !== DEMO_PIN) {
            enteredPin = "";
            updatePinDisplay();
            showMessage(t("wrongPin"), "error");
            return;
        }

        if (pendingAmount > wallet.balance) {
            cancelPayment();
            showMessage(t("balanceChanged"), "error");
            return;
        }

        wallet.balance -= pendingAmount;

        const transaction = {
            id: generateTransactionId(),
            amount: pendingAmount,
            date: new Date().toLocaleString(
                currentLanguage === "kn" ? "kn-IN" :
                currentLanguage === "hi" ? "hi-IN" : "en-IN"
            )
        };

        wallet.transactions.unshift(transaction);
        wallet.transactions = wallet.transactions.slice(0, 20);

        saveWallet();
        updateBalance();
        renderTransactionHistory();

        elements.receiptAmount.textContent = formatMoney(transaction.amount);
        elements.receiptBalance.textContent = formatMoney(wallet.balance);
        elements.receiptTransactionId.textContent = transaction.id;

        elements.receiptSection.hidden = false;
        elements.receiptSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        enteredPin = "";
        pendingAmount = 0;
        paymentPending = false;

        elements.pinSection.hidden = true;
        elements.paymentAmount.value = "";

        showMessage(t("paymentSuccessMessage"), "success");
    }

    function cancelPayment() {
        enteredPin = "";
        pendingAmount = 0;
        paymentPending = false;

        elements.pinSection.hidden = true;
        elements.demoPin.value = "";

        clearMessage();
    }

    function resetWallet() {
        if (!window.confirm(t("resetConfirm"))) return;

        wallet = {
            balance: STARTING_BALANCE,
            transactions: []
        };

        enteredPin = "";
        pendingAmount = 0;
        paymentPending = false;

        saveWallet();
        updateBalance();
        renderTransactionHistory();

        elements.pinSection.hidden = true;
        elements.receiptSection.hidden = true;
        elements.paymentAmount.value = "";
        elements.demoPin.value = "";

        showMessage(t("resetSuccess"), "success");
    }

    function renderTransactionHistory() {
        if (!elements.transactionHistory) return;

        elements.transactionHistory.replaceChildren();

        if (wallet.transactions.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = t("emptyHistory");
            elements.transactionHistory.appendChild(empty);
            return;
        }

        wallet.transactions.forEach(transaction => {
            const item = document.createElement("div");
            item.className = "transaction-item";

            const details = document.createElement("div");

            const amount = document.createElement("strong");
            amount.textContent = formatMoney(transaction.amount);

            const date = document.createElement("p");
            date.textContent = transaction.date;

            const status = document.createElement("span");
            status.className = "badge";
            status.textContent = t("historySuccess");

            const id = document.createElement("small");
            id.textContent = transaction.id;

            details.append(amount, date, status);
            item.append(details, id);
            elements.transactionHistory.appendChild(item);
        });
    }

    function newPayment() {
        elements.receiptSection.hidden = true;
        elements.paymentAmount.value = "";
        clearMessage();
        elements.paymentAmount.focus();
    }

    function setupEvents() {
        elements.payButton.addEventListener("click", startPayment);
        elements.demoKeypad.addEventListener("click", handleKeypadClick);
        elements.confirmPayment.addEventListener("click", confirmPayment);
        elements.cancelPayment.addEventListener("click", cancelPayment);
        elements.resetWallet.addEventListener("click", resetWallet);
        elements.newPayment.addEventListener("click", newPayment);
        elements.printReceipt.addEventListener("click", () => window.print());

        elements.paymentAmount.addEventListener("keydown", event => {
            if (event.key === "Enter") startPayment();
        });

        elements.demoPin.readOnly = true;
    }

    function initialize() {
        if (!getElements()) {
            const message = document.createElement("p");
            message.textContent = "The UPI simulator could not load. Please check the HTML element IDs.";
            message.style.cssText = "padding:20px;background:#fee;color:#900;";
            document.querySelector("main")?.prepend(message);
            return;
        }

        elements.pinSection.hidden = true;
        elements.receiptSection.hidden = true;
        elements.upiMessage.hidden = true;

        loadWallet();
        setupEvents();
        translatePage();

        document.addEventListener("digisaathi:languageChanged", translatePage);

        document.getElementById("languageSelect")?.addEventListener("change", () => {
            // app.js stores the selected language. This also updates
            // the simulator if the event is delayed or not dispatched.
            window.setTimeout(translatePage, 100);
        });

        window.addEventListener("storage", event => {
            if (event.key === "digisaathi_language") {
                translatePage();
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initialize);

})();
