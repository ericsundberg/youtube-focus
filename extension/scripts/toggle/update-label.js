"use strict";

function updateToggleLabel(toggle, surface) {
    toggle.firstChild.nodeValue = surface === "watch"
        ? "Suggested videos"
        : "Home feed";
}