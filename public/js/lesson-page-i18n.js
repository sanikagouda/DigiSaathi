
(() => {
    "use strict";

    const translations = {
        en: {
            title: "Digital Lesson - DigiSaathi",
            safetyBanner: "SIMULATION ENVIRONMENT: Never enter real Bank PINs, OTPs, or Passwords.",
            home: "Home",
            dashboard: "Dashboard",
            lessons: "Lessons",
            videos: "Videos",
            help: "Help",
            logout: "Logout",
            accessibility: "Accessibility Settings",
            highContrast: "High Contrast",
            readAloud: "Read Aloud",
            stopReading: "Stop Reading",
            voiceNavigation: "Voice Navigation",
            selectLanguage: "Select Language:",
            back: "← Back to All Lessons",
            lessonStatus: "Status:",
            notCompleted: "Not completed",
            completed: "Completed",
            progress: "Your Learning Progress",
            objectives: "What You Will Learn",
            objectivesIntro: "After completing this lesson, you will be able to:",
            explanation: "Lesson Explanation",
            importantPoints: "Important Points to Remember",
            practicalExample: "Practical Example",
            quiz: "Test Your Knowledge",
            questions: "3 Questions",
            quizInstruction: "Answer all three questions. You need at least two correct answers to complete this lesson.",
            submitQuiz: "Submit Quiz",
            quizResult: "Quiz Result",
            lessonCompleted: "Lesson Completed!",
            congratulations: "Congratulations! You have successfully completed this lesson.",
            continueLearning: "Continue Learning",
            previous: "← Previous Lesson",
            allLessons: "All Lessons",
            next: "Next Lesson →",
            safetyReminder: "Remember Your Digital Safety",
            safetyText: "Never share your real OTP, bank PIN, UPI PIN or passwords with anyone.",
            cybercrime: "If you experience financial cybercrime in India, contact your bank immediately and call",
            footer: "© 2026 DigiSaathi - Digital and UPI Safety Academy",
            footerTagline: "Learn Digital Skills. Stay Safe Online.",
            loadingLesson: "Loading lesson...",
            loadingDescription: "Please wait while the lesson loads.",
            loadingObjectives: "Loading learning objectives...",
            loadingContent: "Loading lesson content...",
            loadingPoints: "Loading important points...",
            loadingExample: "Loading practical example...",
            loadingQuiz: "Loading quiz questions...",
            lessonOf: "Lesson",
            of: "of",
            progressText: "lessons completed",
            previousUnavailable: "You are viewing the first lesson.",
            nextUnavailable: "You have reached the last lesson."
        },

        kn: {
            title: "ಡಿಜಿಟಲ್ ಪಾಠ - ಡಿಜಿಸಾಥಿ",
            safetyBanner: "ಅಭ್ಯಾಸ ಪರಿಸರ: ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN, OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.",
            home: "ಮುಖಪುಟ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            lessons: "ಪಾಠಗಳು",
            videos: "ವೀಡಿಯೊಗಳು",
            help: "ಸಹಾಯ",
            logout: "ಲಾಗ್ ಔಟ್",
            accessibility: "ಪ್ರವೇಶಸೌಲಭ್ಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
            highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
            readAloud: "ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
            stopReading: "ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
            voiceNavigation: "ಧ್ವನಿ ಮೂಲಕ ನ್ಯಾವಿಗೇಶನ್",
            selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
            back: "← ಎಲ್ಲಾ ಪಾಠಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
            lessonStatus: "ಸ್ಥಿತಿ:",
            notCompleted: "ಪೂರ್ಣಗೊಂಡಿಲ್ಲ",
            completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
            progress: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿ",
            objectives: "ನೀವು ಏನು ಕಲಿಯುವಿರಿ",
            objectivesIntro: "ಈ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ ನಂತರ, ನೀವು:",
            explanation: "ಪಾಠದ ವಿವರಣೆ",
            importantPoints: "ನೆನಪಿಡಬೇಕಾದ ಪ್ರಮುಖ ಅಂಶಗಳು",
            practicalExample: "ಪ್ರಾಯೋಗಿಕ ಉದಾಹರಣೆ",
            quiz: "ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ",
            questions: "3 ಪ್ರಶ್ನೆಗಳು",
            quizInstruction: "ಮೂರು ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ಈ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಕನಿಷ್ಠ ಎರಡು ಸರಿಯಾದ ಉತ್ತರಗಳು ಅಗತ್ಯ.",
            submitQuiz: "ಉತ್ತರಗಳನ್ನು ಸಲ್ಲಿಸಿ",
            quizResult: "ಪ್ರಶ್ನೋತ್ತರ ಫಲಿತಾಂಶ",
            lessonCompleted: "ಪಾಠ ಪೂರ್ಣಗೊಂಡಿದೆ!",
            congratulations: "ಅಭಿನಂದನೆಗಳು! ನೀವು ಈ ಪಾಠವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.",
            continueLearning: "ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",
            previous: "← ಹಿಂದಿನ ಪಾಠ",
            allLessons: "ಎಲ್ಲಾ ಪಾಠಗಳು",
            next: "ಮುಂದಿನ ಪಾಠ →",
            safetyReminder: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯನ್ನು ನೆನಪಿಡಿ",
            safetyText: "ನಿಮ್ಮ ನಿಜವಾದ OTP, ಬ್ಯಾಂಕ್ PIN, UPI PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
            cybercrime: "ಭಾರತದಲ್ಲಿ ಆರ್ಥಿಕ ಸೈಬರ್ ಅಪರಾಧ ಸಂಭವಿಸಿದರೆ, ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಈ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ",
            footer: "© 2026 ಡಿಜಿಸಾಥಿ - ಡಿಜಿಟಲ್ ಮತ್ತು UPI ಸುರಕ್ಷತಾ ಅಕಾಡೆಮಿ",
            footerTagline: "ಡಿಜಿಟಲ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ. ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರಿ.",
            loadingLesson: "ಪಾಠ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
            loadingDescription: "ದಯವಿಟ್ಟು ಪಾಠ ಲೋಡ್ ಆಗುವವರೆಗೆ ಕಾಯಿರಿ.",
            loadingObjectives: "ಕಲಿಕೆಯ ಉದ್ದೇಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            loadingContent: "ಪಾಠದ ವಿಷಯವನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            loadingPoints: "ಪ್ರಮುಖ ಅಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            loadingExample: "ಪ್ರಾಯೋಗಿಕ ಉದಾಹರಣೆಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            loadingQuiz: "ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
            lessonOf: "ಪಾಠ",
            of: "ರಲ್ಲಿ",
            progressText: "ಪಾಠಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ",
            previousUnavailable: "ನೀವು ಮೊದಲ ಪಾಠವನ್ನು ವೀಕ್ಷಿಸುತ್ತಿದ್ದೀರಿ.",
            nextUnavailable: "ನೀವು ಕೊನೆಯ ಪಾಠವನ್ನು ತಲುಪಿದ್ದೀರಿ."
        },

        hi: {
            title: "डिजिटल पाठ - डिजीसाथी",
            safetyBanner: "अभ्यास वातावरण: कभी भी असली बैंक PIN, OTP या पासवर्ड दर्ज न करें।",
            home: "होम",
            dashboard: "डैशबोर्ड",
            lessons: "पाठ",
            videos: "वीडियो",
            help: "सहायता",
            logout: "लॉग आउट",
            accessibility: "सुलभता सेटिंग्स",
            highContrast: "हाई कॉन्ट्रास्ट",
            readAloud: "ज़ोर से पढ़ें",
            stopReading: "पढ़ना बंद करें",
            voiceNavigation: "आवाज़ से नेविगेशन",
            selectLanguage: "भाषा चुनें:",
            back: "← सभी पाठों पर वापस जाएँ",
            lessonStatus: "स्थिति:",
            notCompleted: "पूरा नहीं हुआ",
            completed: "पूरा हुआ",
            progress: "आपकी सीखने की प्रगति",
            objectives: "आप क्या सीखेंगे",
            objectivesIntro: "इस पाठ को पूरा करने के बाद, आप:",
            explanation: "पाठ की व्याख्या",
            importantPoints: "याद रखने योग्य महत्वपूर्ण बातें",
            practicalExample: "व्यावहारिक उदाहरण",
            quiz: "अपना ज्ञान जाँचें",
            questions: "3 प्रश्न",
            quizInstruction: "तीनों प्रश्नों के उत्तर दें। इस पाठ को पूरा करने के लिए कम से कम दो सही उत्तर आवश्यक हैं।",
            submitQuiz: "उत्तर जमा करें",
            quizResult: "प्रश्नोत्तरी का परिणाम",
            lessonCompleted: "पाठ पूरा हुआ!",
            congratulations: "बधाई हो! आपने यह पाठ सफलतापूर्वक पूरा कर लिया है।",
            continueLearning: "सीखना जारी रखें",
            previous: "← पिछला पाठ",
            allLessons: "सभी पाठ",
            next: "अगला पाठ →",
            safetyReminder: "अपनी डिजिटल सुरक्षा याद रखें",
            safetyText: "अपना असली OTP, बैंक PIN, UPI PIN या पासवर्ड किसी के साथ साझा न करें।",
            cybercrime: "भारत में वित्तीय साइबर अपराध होने पर तुरंत अपने बैंक से संपर्क करें और इस नंबर पर कॉल करें",
            footer: "© 2026 डिजीसाथी - डिजिटल और UPI सुरक्षा अकादमी",
            footerTagline: "डिजिटल कौशल सीखें। ऑनलाइन सुरक्षित रहें।",
            loadingLesson: "पाठ लोड हो रहा है...",
            loadingDescription: "कृपया पाठ लोड होने तक प्रतीक्षा करें।",
            loadingObjectives: "सीखने के उद्देश्यों को लोड किया जा रहा है...",
            loadingContent: "पाठ की सामग्री लोड की जा रही है...",
            loadingPoints: "महत्वपूर्ण बातें लोड की जा रही हैं...",
            loadingExample: "व्यावहारिक उदाहरण लोड किया जा रहा है...",
            loadingQuiz: "प्रश्न लोड किए जा रहे हैं...",
            lessonOf: "पाठ",
            of: "में से",
            progressText: "पाठ पूरे हुए",
            previousUnavailable: "आप पहला पाठ देख रहे हैं।",
            nextUnavailable: "आप अंतिम पाठ पर पहुँच गए हैं।"
        }
    };

    function getLanguage() {
        const saved = localStorage.getItem("digisaathi_language");
        const appLanguage = window.DigiSaathi?.language;
        const selector = document.getElementById("languageSelect");

        const language = saved || appLanguage || selector?.value || "en";

        return translations[language] ? language : "en";
    }

    function setText(selector, value) {
        const element = document.querySelector(selector);

        if (element && value) {
            element.textContent = value;
        }
    }

    function translatePage(language) {
        const selectedLanguage = translations[language]
            ? language
            : "en";

        const t = translations[selectedLanguage];

        localStorage.setItem("digisaathi_language", selectedLanguage);

        const selector = document.getElementById("languageSelect");

        if (selector) {
            selector.value = selectedLanguage;
        }

        document.documentElement.lang = selectedLanguage;
        document.title = t.title;

        // Safety banner
        const safetyBanner = document.querySelector(".safety-banner");

        if (safetyBanner) {
            safetyBanner.textContent = t.safetyBanner;
        }

        // Navigation
        const navLinks = document.querySelectorAll("#navigation a");
        const navKeys = ["home", "dashboard", "lessons", "videos", "help"];

        navLinks.forEach((link, index) => {
            if (navKeys[index]) {
                link.textContent = t[navKeys[index]];
            }
        });

        setText("[data-auth-logout]", t.logout);

        // Accessibility
        setText(".accessibility-toolbar h2", t.accessibility);
        setText("#contrastToggle", t.highContrast);
        setText("#readAloud", t.readAloud);
        setText("#stopReading", t.stopReading);
        setText("#voiceNavigation", t.voiceNavigation);

        const languageLabel = document.querySelector(
            'label[for="languageSelect"]'
        );

        if (languageLabel) {
            languageLabel.textContent = t.selectLanguage;
        }

        // Back navigation
        setText(".page-navigation a", t.back);

        // Lesson status label
        const statusLabel = document.querySelector(
            ".lesson-header p strong"
        );

        if (statusLabel) {
            statusLabel.textContent = t.lessonStatus;
        }

        // Lesson completion status
        const status = document.getElementById("lessonCompletionStatus");

        if (status) {
            if (!status.dataset.completed) {
                const currentText = status.textContent.trim();

                const completedTexts = Object.values(translations).map(
                    item => item.completed
                );

                status.dataset.completed =
                    completedTexts.includes(currentText) ? "true" : "false";
            }

            status.textContent =
                status.dataset.completed === "true"
                    ? t.completed
                    : t.notCompleted;
        }

        // Progress
        setText(".lesson-progress-section h2", t.progress);

        // Objectives
        const objectiveSection = document.getElementById("lessonObjectives")
            ?.closest(".lesson-section");

        if (objectiveSection) {
            const heading = objectiveSection.querySelector("h2");
            const intro = objectiveSection.querySelector("p");

            if (heading) heading.textContent = t.objectives;
            if (intro) intro.textContent = t.objectivesIntro;
        }

        // Explanation
        const body = document.getElementById("lessonBody");

        if (body) {
            const heading = body.closest(".lesson-section")
                ?.querySelector("h2");

            if (heading) heading.textContent = t.explanation;
        }

        // Important points
        const points = document.getElementById("lessonKeyPoints");

        if (points) {
            const heading = points.closest(".lesson-section")
                ?.querySelector("h2");

            if (heading) heading.textContent = t.importantPoints;
        }

        // Practical example
        const example = document.getElementById("lessonExample");

        if (example) {
            const heading = example.closest(".lesson-section")
                ?.querySelector("h2");

            if (heading) heading.textContent = t.practicalExample;
        }

        // Quiz
        const quizSection = document.getElementById("lessonQuizForm")
            ?.closest(".quiz-section");

        if (quizSection) {
            const heading = quizSection.querySelector(".quiz-heading h2");
            const instruction = quizSection.querySelector(".quiz-heading + p");

            if (heading) heading.textContent = t.quiz;
            if (instruction) instruction.textContent = t.quizInstruction;
        }

        setText("#quizQuestionCount", t.questions);
        setText("#submitQuiz", t.submitQuiz);
        setText("#quizResultTitle", t.quizResult);

        // Completion message
        const completion = document.getElementById("lessonCompletionMessage");

        if (completion) {
            const heading = completion.querySelector("h3");
            const paragraphs = completion.querySelectorAll("p");
            const link = completion.querySelector("a");

            if (heading) heading.textContent = t.lessonCompleted;

            if (paragraphs[0]) {
                paragraphs[0].textContent = t.congratulations;
            }

            if (link) {
                link.textContent = t.continueLearning;
            }
        }

        // Lesson navigation
        setText("#previousLesson", t.previous);
        setText(".lesson-navigation a", t.allLessons);
        setText("#nextLesson", t.next);

        // Safety reminder
        const safetySection = document.querySelector(".safety-section");

        if (safetySection) {
            const heading = safetySection.querySelector("h2");
            const paragraphs = safetySection.querySelectorAll("p");

            if (heading) heading.textContent = t.safetyReminder;
            if (paragraphs[0]) paragraphs[0].textContent = t.safetyText;

            if (paragraphs[1]) {
                paragraphs[1].textContent = "";

                const message = document.createTextNode(t.cybercrime + " ");

                const phoneLink = document.createElement("a");
                phoneLink.href = "tel:1930";
                phoneLink.textContent = "1930";

                paragraphs[1].append(message, phoneLink, ".");
            }
        }

        // Footer
        const footerParagraphs = document.querySelectorAll(".main-footer p");

        if (footerParagraphs[0]) {
            footerParagraphs[0].textContent = t.footer;
        }

        if (footerParagraphs[1]) {
            footerParagraphs[1].textContent = t.footerTagline;
        }

        // Notify other scripts
        document.dispatchEvent(
            new CustomEvent("digisaathi:pageTranslated", {
                detail: {
                    language: selectedLanguage,
                    translations: t
                }
            })
        );
    }

    // Initialize the page translation system
    function initialize() {
        const selector = document.getElementById("languageSelect");

        // Listen for language changes from app.js.
        // app.js is the only script that handles the selector change.
        document.addEventListener("digisaathi:languageChanged", (event) => {
            const language = event.detail?.language || getLanguage();

            translatePage(language);
        });

        // Apply the saved language when the page opens
        translatePage(getLanguage());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

    window.DigiSaathiPageI18n = {
        translatePage,
        getLanguage,
        translations
    };
})();
