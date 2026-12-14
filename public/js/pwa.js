
// DigiSaathi PWA Service Worker Registration

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("/service-worker.js")
            .then((registration) => {
                console.log(
                    "DigiSaathi PWA registered successfully!",
                    registration.scope
                );
            })
            .catch((error) => {
                console.error(
                    "DigiSaathi PWA registration failed:",
                    error
                );
            });
    });
}
