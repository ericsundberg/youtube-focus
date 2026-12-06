"use strict";

console.info("[YouTube Focus] Content script initialized.");

const toggle = createFeedToggle(false, (enabled) => {
    setFeedVisibility(enabled, getFocusSurface(window.location.pathname));
});

observeFeedToggle(toggle, (surface) => {
    if (surface) {
        updateToggleLabel(toggle, surface);
    }
    setFeedVisibility(toggle.control.checked, surface);
});