"use strict";

function getFocusSurface(pathname) {
    if (isHomepage(pathname)) {
        return "home";
    }
    if (pathname === "/watch") {
        return "watch";
    }
    return null;
}