"use strict";

function findFocusTarget(surface) {
    if (surface === "home") {
        return document.querySelector(
            'ytd-two-column-browse-results-renderer[page-subtype="home"]'
        );
    }
    if (surface === "watch") {
        return document.querySelector(
            "ytd-watch-flexy #related, " +
            "ytd-watch-flexy ytd-watch-next-secondary-results-renderer"
        );
    }
    return null;
}