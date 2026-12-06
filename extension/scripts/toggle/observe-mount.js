"use strict";

function createMountReconciler(toggle, onMountChange) {
    let previous;

    return () => {
        const surface = getFocusSurface(window.location.pathname);
        const mounted = mountFeedToggle(toggle, surface) ? surface : null;
        if (!mounted) {
            toggle.remove();
        }
        if (mounted !== previous) {
            previous = mounted;
            onMountChange(mounted);
        }
    };
}

function observeFeedToggle(toggle, onMountChange) {
    const reconcile = createMountReconciler(toggle, onMountChange);
    const observer = new MutationObserver(reconcile);
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["page-subtype", "id"]
    });
    document.addEventListener("yt-navigate-finish", reconcile);
    window.addEventListener("popstate", reconcile);
    window.addEventListener("pageshow", reconcile);
    reconcile();
}