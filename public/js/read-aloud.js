/* =====================================================
   DIGISAATHI - BROWSER BASED READ ALOUD
   Supports English, Kannada and Hindi.
   Does not use Python or the gTTS service.
===================================================== */

(() => {
    "use strict";

    if (!("speechSynthesis" in window) ||
        !("SpeechSynthesisUtterance" in window)) {
        console.error("This browser does not support speech synthesis.");
        return;
    }

    const speech = window.speechSynthesis;

    const languageCodes = {
        en: "en-IN",
        kn: "kn-IN",
        hi: "hi-IN"
    };

    let textChunks = [];
    let currentChunk = 0;
    let isReading = false;

    // Get the language currently selected in DigiSaathi.
    function getSelectedLanguage() {
        const selector = document.getElementById("languageSelect");

        const language =
            selector?.value ||
            localStorage.getItem("digisaathi_language") ||
            window.DigiSaathi?.language ||
            "en";

        return languageCodes[language] ? language : "en";
    }

    // Show messages in the existing voice status area.
    function showStatus(message) {
        const status = document.getElementById("voiceStatus");

        if (status) {
            status.textContent = message;
        }
    }

    // Get the visible page content without buttons and controls.
    function getPageText() {
        const main =
            document.getElementById("mainContent") ||
            document.querySelector("main") ||
            document.body;

        const copy = main.cloneNode(true);

        copy.querySelectorAll(
            "script, style, noscript, button, input, select, textarea, " +
            "nav, footer, [aria-hidden='true'], .voice-status"
        ).forEach(element => element.remove());

        return (copy.innerText || copy.textContent || "")
            .replace(/\s+/g, " ")
            .trim();
    }

    // Split long page text into smaller speech sections.
    function splitTextIntoChunks(text, maxLength = 180) {
        const words = text.split(/\s+/);
        const chunks = [];
        let current = "";

        words.forEach(word => {
            if (!word) return;

            const candidate = current
                ? current + " " + word
                : word;

            if (candidate.length > maxLength && current) {
                chunks.push(current);
                current = word;
            } else {
                current = candidate;
            }
        });

        if (current) {
            chunks.push(current);
        }

        return chunks;
    }

    // Find a matching installed voice, if available.
    function getMatchingVoice(languageCode) {
        const voices = speech.getVoices();

        return (
            voices.find(voice =>
                voice.lang.toLowerCase() === languageCode.toLowerCase()
            ) ||
            voices.find(voice =>
                voice.lang.toLowerCase().startsWith(
                    languageCode.slice(0, 2).toLowerCase()
                )
            ) ||
            null
        );
    }

    // Speak the next section of the page.
    function speakNextChunk() {
        if (!isReading) return;

        if (currentChunk >= textChunks.length) {
            isReading = false;
            showStatus("Read Aloud completed.");
            return;
        }

        const language = getSelectedLanguage();
        const languageCode = languageCodes[language];

        const utterance = new SpeechSynthesisUtterance(
            textChunks[currentChunk]
        );

        utterance.lang = languageCode;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        const matchingVoice = getMatchingVoice(languageCode);

        if (matchingVoice) {
            utterance.voice = matchingVoice;
        }

        utterance.onend = () => {
            if (!isReading) return;

            currentChunk++;
            speakNextChunk();
        };

        utterance.onerror = event => {
            if (event.error === "canceled" ||
                event.error === "interrupted") {
                return;
            }

            isReading = false;
            showStatus("Speech could not continue. Please try again.");
            console.error("Read Aloud error:", event.error);
        };

        speech.speak(utterance);
    }

    // Start reading the page.
    function startReading() {
        stopReading();

        const pageText = getPageText();

        if (!pageText) {
            showStatus("There is no page text to read.");
            return;
        }

        textChunks = splitTextIntoChunks(pageText);
        currentChunk = 0;
        isReading = true;

        speech.cancel();

        showStatus("Read Aloud started.");

        // Give the browser a moment to clear its previous speech queue.
        window.setTimeout(() => {
            if (isReading) {
                speakNextChunk();
            }
        }, 100);
    }

    // Stop all currently playing speech.
    function stopReading() {
        isReading = false;
        currentChunk = 0;
        textChunks = [];

        speech.cancel();

        showStatus("Read Aloud stopped.");
    }

    // Capture clicks before the old gTTS button handlers.
    const readButton = document.getElementById("readAloud");
    const stopButton = document.getElementById("stopReading");

    if (readButton) {
        readButton.addEventListener("click", event => {
            event.preventDefault();
            event.stopImmediatePropagation();
            startReading();
        }, true);
    }

    if (stopButton) {
        stopButton.addEventListener("click", event => {
            event.preventDefault();
            event.stopImmediatePropagation();
            stopReading();
        }, true);
    }

    // Stop speech if the user leaves the page.
    window.addEventListener("beforeunload", stopReading);

    // Make these functions available for debugging if needed.
    window.DigiSaathiReadAloud = {
        start: startReading,
        stop: stopReading
    };

})();