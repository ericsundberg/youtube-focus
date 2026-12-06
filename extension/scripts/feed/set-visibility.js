"use strict";

function setFeedVisibility(feedEnabled, surface) {
    const root = document.documentElement;
    root.toggleAttribute(
        "data-youtube-focus-feed-hidden",
        !feedEnabled && surface === "home"
    );
    root.toggleAttribute(
        "data-youtube-focus-sidebar-hidden",
        !feedEnabled && surface === "watch"
    );
}