"use strict";

function mountFeedToggle(toggle, surface) {
    if (!document.body || !findFocusTarget(surface)) {
        return false;
    }
    if (toggle.parentElement !== document.body) {
        document.body.append(toggle);
    }
    return true;
}