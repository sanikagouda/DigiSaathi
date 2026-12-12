
/* ==========================================
   DIGISAATHI - VOICE NAVIGATION & READ ALOUD

   Features:
   1. Voice commands
   2. English, Kannada and Hindi support
   3. Navigate between website pages
   4. Voice command help
   5. Start and stop listening
   6. Full-page Read Aloud using Python gTTS
   7. Stop generated audio at any time
========================================== */

(() => {
    "use strict";

    // =====================================
    // VOICE RECOGNITION SETUP
    // =====================================

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    let recognition = null;
    let isListening = false;

    const voiceButton =
        document.getElementById("voiceNavigation");

    // =====================================
    // gTTS AUDIO VARIABLES
    // =====================================

    let currentAudio = null;
    let currentAudioUrl = null;
    let currentTtsController = null;

    // =====================================
    // VOICE STATUS MESSAGE
    // =====================================

    function showVoiceStatus(message, type = "info") {
        let status = document.getElementById("voiceStatus");

        if (!status) {
            status = document.createElement("div");
            status.id = "voiceStatus";
            status.className = "voice-status";

            document.body.appendChild(status);
        }

        status.textContent = message;
        status.dataset.type = type;
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
    }

    // =====================================
    // GET SELECTED WEBSITE LANGUAGE
    // =====================================

    function getCurrentLanguage() {
        try {
            const language =
                window.DigiSaathi?.language ||
                localStorage.getItem("digisaathi_language") ||
                "en";

            return ["en", "kn", "hi"].includes(language)
                ? language
                : "en";

        } catch (error) {
            return "en";
        }
    }

    // =====================================
    // SPEECH LANGUAGE CODES
    // =====================================

    function getSpeechLanguage() {
        const language = getCurrentLanguage();

        const languages = {
            en: "en-IN",
            kn: "kn-IN",
            hi: "hi-IN"
        };

        return languages[language] || "en-IN";
    }

    // =====================================
    // READ SHORT VOICE MESSAGES
    // Used for voice navigation feedback
    // =====================================

    function speakMessage(message) {
        if (!("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech =
            new SpeechSynthesisUtterance(message);

        speech.lang = getSpeechLanguage();
        speech.rate = 0.9;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }

    // =====================================
    // VOICE COMMAND DESTINATIONS
    // =====================================

    const commands = [
        {
            keywords: [
                "upi",
                "open upi",
                "upi simulator",
                "payment practice",
                "यूपीआई",
                "यूपीआई खोलो",
                "ಯುಪಿಐ",
                "ಯುಪಿಐ ತೆರೆಯಿರಿ"
            ],
            page: "/upi-simulator.html",
            message: "Opening UPI practice simulator."
        },
        {
            keywords: [
                "scam",
                "open scam checker",
                "scam checker",
                "check scam",
                "धोखाधड़ी",
                "स्कैम चेकर",
                "ಮೋಸ",
                "ಸ್ಕ್ಯಾಮ್ ಚೆಕರ್"
            ],
            page: "/scam-checker.html",
            message: "Opening scam checker."
        },
        {
            keywords: [
                "whatsapp",
                "open whatsapp",
                "whatsapp safety",
                "व्हाट्सएप",
                "व्हाट्सएप खोलो",
                "ವಾಟ್ಸಾಪ್",
                "ವಾಟ್ಸಾಪ್ ತೆರೆಯಿರಿ"
            ],
            page: "/whatsapp-lab.html",
            message: "Opening WhatsApp safety practice."
        },
        {
            keywords: [
                "videos",
                "open videos",
                "video tutorials",
                "वीडियो",
                "वीडियो खोलो",
                "ವೀಡಿಯೊ",
                "ವೀಡಿಯೊ ತೆರೆಯಿರಿ"
            ],
            page: "/videos.html",
            message: "Opening video tutorials."
        },
        {
            keywords: [
                "family",
                "open family",
                "trusted contacts",
                "परिवार",
                "परिवार खोलो",
                "ಕುಟುಂಬ",
                "ಕುಟುಂಬ ತೆರೆಯಿರಿ"
            ],
            page: "/family.html",
            message: "Opening trusted family contacts."
        },
        {
            keywords: [
                "lessons",
                "open lessons",
                "learning",
                "courses",
                "पाठ",
                "सबक",
                "ಪಾಠಗಳು",
                "ಕಲಿಕೆ"
            ],
            page: "/lessons.html",
            message: "Opening learning lessons."
        },
        {
            keywords: [
                "certificate",
                "open certificate",
                "my certificate",
                "प्रमाणपत्र",
                "ಪ್ರಮಾಣಪತ್ರ"
            ],
            page: "/certificate.html",
            message: "Opening certificate page."
        },
        {
            keywords: [
                "chatbot",
                "open chatbot",
                "help assistant",
                "chat",
                "चैटबॉट",
                "ಸಹಾಯಕ"
            ],
            page: "/chatbot.html",
            message: "Opening DigiSaathi help assistant."
        },
        {
            keywords: [
                "dashboard",
                "open dashboard",
                "home",
                "मुख्य पृष्ठ",
                "होम",
                "ಮುಖಪುಟ",
                "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್"
            ],
            page: "/dashboard.html",
            message: "Opening dashboard."
        },
        {
            keywords: [
                "home page",
                "open home",
                "main page",
                "मुखपृष्ठ",
                "ಮುಖ್ಯ ಪುಟ"
            ],
            page: "/index.html",
            message: "Opening home page."
        }
    ];

    // =====================================
    // VOICE COMMAND HELP
    // =====================================

    function showHelp() {
        const message =
            "You can say: Open UPI, Open Scam Checker, " +
            "Open WhatsApp, Open Videos, Open Family, " +
            "Open Lessons, Open Certificate, or Open Dashboard.";

        showVoiceStatus(message, "info");
        speakMessage(message);
    }

    // =====================================
    // PROCESS VOICE COMMAND
    // =====================================

    function processVoiceCommand(transcript) {
        const spokenText = transcript
            .toLowerCase()
            .trim()
            .replace(/[.,!?।]/g, "");

        if (
            spokenText === "help" ||
            spokenText.includes("show help") ||
            spokenText.includes("सहायता") ||
            spokenText.includes("ಸಹಾಯ")
        ) {
            showHelp();
            return;
        }

        const matchedCommand = commands.find(command =>
            command.keywords.some(keyword =>
                spokenText.includes(keyword.toLowerCase())
            )
        );

        if (matchedCommand) {
            showVoiceStatus(
                matchedCommand.message,
                "success"
            );

            speakMessage(matchedCommand.message);

            setTimeout(() => {
                window.location.href = matchedCommand.page;
            }, 900);

        } else {
            const message =
                "Sorry, I did not understand. " +
                "Say Help to hear the available commands.";

            showVoiceStatus(message, "error");
            speakMessage(message);
        }
    }

    // =====================================
    // START VOICE NAVIGATION
    // =====================================

    function startVoiceNavigation() {
        if (!SpeechRecognition) {
            showVoiceStatus(
                "Voice recognition is not supported in this browser. " +
                "Please try a supported browser such as Chrome.",
                "error"
            );
            return;
        }

        if (isListening) {
            stopVoiceNavigation();
            return;
        }

        recognition = new SpeechRecognition();

        recognition.lang = getSpeechLanguage();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 3;

        recognition.onstart = function () {
            isListening = true;

            if (voiceButton) {
                voiceButton.setAttribute(
                    "aria-pressed",
                    "true"
                );

                voiceButton.textContent = "Listening...";
            }

            showVoiceStatus(
                "Listening... Please speak a command.",
                "info"
            );
        };

        recognition.onresult = function (event) {
            const transcript =
                event.results[
                    event.results.length - 1
                ][0].transcript;

            showVoiceStatus(
                "You said: " + transcript,
                "success"
            );

            processVoiceCommand(transcript);
        };

        recognition.onerror = function (event) {
            isListening = false;

            if (voiceButton) {
                voiceButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

                voiceButton.textContent =
                    "Voice Navigation";
            }

            let message =
                "Voice recognition could not continue.";

            if (event.error === "not-allowed") {
                message =
                    "Microphone permission was denied. " +
                    "Please allow microphone access in your browser settings.";

            } else if (event.error === "no-speech") {
                message =
                    "No speech detected. Please try speaking again.";

            } else if (event.error === "network") {
                message =
                    "A network error occurred during voice recognition.";
            }

            showVoiceStatus(message, "error");
        };

        recognition.onend = function () {
            isListening = false;

            if (voiceButton) {
                voiceButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

                voiceButton.textContent =
                    "Voice Navigation";
            }
        };

        try {
            recognition.start();

        } catch (error) {
            showVoiceStatus(
                "Could not start voice recognition. Please try again.",
                "error"
            );
        }
    }

    // =====================================
    // STOP VOICE NAVIGATION
    // =====================================

    function stopVoiceNavigation() {
        if (recognition && isListening) {
            recognition.stop();
        }

        isListening = false;

        if (voiceButton) {
            voiceButton.setAttribute(
                "aria-pressed",
                "false"
            );

            voiceButton.textContent =
                "Voice Navigation";
        }

        showVoiceStatus(
            "Voice navigation stopped.",
            "info"
        );
    }

    // =====================================
    // CONNECT VOICE NAVIGATION BUTTON
    // =====================================

    function setupVoiceButton() {
        if (!voiceButton) {
            return;
        }

        voiceButton.setAttribute(
            "aria-pressed",
            "false"
        );

        voiceButton.addEventListener(
            "click",
            startVoiceNavigation
        );
    }

    // =====================================
    // STOP PAGE AUDIO
    // =====================================

    function stopPageReading() {
        if (currentTtsController) {
            currentTtsController.abort();
            currentTtsController = null;
        }

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentAudio = null;
        }

        if (currentAudioUrl) {
            URL.revokeObjectURL(currentAudioUrl);
            currentAudioUrl = null;
        }
    }

    // =====================================
    // READ ALOUD - COMPLETE PAGE USING gTTS
    // =====================================

    function setupReadAloud() {
        const readButton =
            document.getElementById("readAloud");

        const stopButton =
            document.getElementById("stopReading");

        // ---------------------------------
        // READ ALOUD BUTTON
        // ---------------------------------

        if (readButton) {
            readButton.addEventListener(
                "click",
                async function () {

                    // Stop any previous reading.
                    stopPageReading();

                    // Cancel browser speech, if running.
                    if ("speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                    }

                    const requestController =
                        new AbortController();

                    currentTtsController =
                        requestController;

                    try {
                        // Get the main page content.
                        const content =
                            document.querySelector("main") ||
                            document.body;

                        // Clone the content.
                        const pageCopy =
                            content.cloneNode(true);

                        // Remove controls and elements
                        // that should not be read.
                        pageCopy.querySelectorAll(
                            [
                                "button",
                                "input",
                                "select",
                                "textarea",
                                "script",
                                "style",
                                "nav",
                                "audio",
                                "video",
                                "#voiceStatus",
                                "[aria-hidden='true']"
                            ].join(",")
                        ).forEach(element => {
                            element.remove();
                        });

                        const textToRead =
                            pageCopy.innerText.trim();

                        // Check for empty content.
                        if (!textToRead) {
                            throw new Error(
                                "No page content found."
                            );
                        }

                        // Limit the request size.
                        if (textToRead.length > 12000) {
                            throw new Error(
                                "This page is too long for one speech request."
                            );
                        }

                        // Get selected website language.
                        const language =
                            getCurrentLanguage();

                        showVoiceStatus(
                            "Preparing page audio. Please wait...",
                            "info"
                        );

                        // ---------------------------------
                        // GET CSRF TOKEN
                        // ---------------------------------

                        const tokenResponse = await fetch(
                            "/api/csrf-token",
                            {
                                method: "GET",
                                credentials: "same-origin",
                                signal: requestController.signal
                            }
                        );

                        if (!tokenResponse.ok) {
                            throw new Error(
                                "Could not obtain security token."
                            );
                        }

                        const tokenData =
                            await tokenResponse.json();

                        if (!tokenData.csrfToken) {
                            throw new Error(
                                "Security token is missing."
                            );
                        }

                        // ---------------------------------
                        // SEND PAGE TEXT TO PYTHON gTTS
                        // ---------------------------------

                        const response = await fetch(
                            "/api/tts",
                            {
                                method: "POST",
                                credentials: "same-origin",
                                signal: requestController.signal,

                                headers: {
                                    "Content-Type":
                                        "application/json",

                                    "X-CSRF-Token":
                                        tokenData.csrfToken
                                },

                                body: JSON.stringify({
                                    text: textToRead,
                                    language: language
                                })
                            }
                        );

                        if (!response.ok) {
                            let errorMessage =
                                "Speech generation failed.";

                            try {
                                const errorData =
                                    await response.json();

                                errorMessage =
                                    errorData.message ||
                                    errorMessage;

                            } catch (error) {
                                // Keep the default error message.
                            }

                            throw new Error(errorMessage);
                        }

                        // ---------------------------------
                        // RECEIVE GENERATED AUDIO
                        // ---------------------------------

                        const audioBlob =
                            await response.blob();

                        if (requestController.signal.aborted) {
                            return;
                        }

                        if (!audioBlob.size) {
                            throw new Error(
                                "No audio was generated."
                            );
                        }

                        // Create audio URL.
                        currentAudioUrl =
                            URL.createObjectURL(audioBlob);

                        const audio =
                            new Audio(currentAudioUrl);

                        currentAudio = audio;

                        // ---------------------------------
                        // AUDIO COMPLETED
                        // ---------------------------------

                        audio.onended = function () {
                            if (currentAudio === audio) {
                                showVoiceStatus(
                                    "Reading completed.",
                                    "success"
                                );

                                stopPageReading();
                            }
                        };

                        // ---------------------------------
                        // AUDIO ERROR
                        // ---------------------------------

                        audio.onerror = function () {
                            if (currentAudio === audio) {
                                showVoiceStatus(
                                    "Unable to play the generated audio.",
                                    "error"
                                );

                                stopPageReading();
                            }
                        };

                        // Play generated audio.
                        await audio.play();

                        showVoiceStatus(
                            "Reading the complete page aloud...",
                            "success"
                        );

                    } catch (error) {

                        // Ignore requests cancelled by Stop Reading
                        // or by starting another reading request.
                        if (
                            error.name === "AbortError" ||
                            requestController.signal.aborted
                        ) {
                            return;
                        }

                        console.error(
                            "Read Aloud error:",
                            error
                        );

                        showVoiceStatus(
                            error.message ||
                            "Unable to read the page aloud.",
                            "error"
                        );

                        // Only clean up this request's resources.
                        if (
                            currentTtsController ===
                            requestController
                        ) {
                            stopPageReading();
                        }
                    }
                }
            );
        }

        // ---------------------------------
        // STOP READING BUTTON
        // ---------------------------------

        if (stopButton) {
            stopButton.addEventListener(
                "click",
                function () {

                    // Stop gTTS audio and pending requests.
                    stopPageReading();

                    // Stop browser speech too.
                    if ("speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                    }

                    showVoiceStatus(
                        "Reading stopped.",
                        "info"
                    );
                }
            );
        }
    }

    // =====================================
    // INITIALIZE ALL VOICE FEATURES
    // =====================================

   function initVoiceNavigation() {
    setupVoiceButton();
}


    // =====================================
    // PAGE LOAD INITIALIZATION
    // =====================================

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initVoiceNavigation
        );
    } else {
        initVoiceNavigation();
    }

    // =====================================
    // PUBLIC VOICE CONTROLS
    // Preserve existing DigiSaathi API
    // =====================================

    window.DigiSaathiVoice = {
        start: startVoiceNavigation,
        stop: stopVoiceNavigation,
        showHelp: showHelp
    };

})();
