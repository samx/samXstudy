if ("serviceWorker" in navigator) {
  // Check again when returning to the app; never force-reload an active study session.
  navigator.serviceWorker.register("sw.js", {updateViaCache:"none"}).then(registration => {
    let lastCheck = 0;
    const check = () => {
      if (document.visibilityState !== "visible" || !navigator.onLine || Date.now() - lastCheck < 60000) return;
      lastCheck = Date.now();
      registration.update().catch(() => {});
    };
    check();
    document.addEventListener("visibilitychange", check);
    window.addEventListener("online", check);
  }).catch(() => {});
}

