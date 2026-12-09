// ==UserScript==
// @name         Hide Google Docs Link Preview Bubble
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Hides or collapses the link preview bubble in Google Docs
// @match        https://docs.google.com/*
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    const css = `
        .docs-bubble.docs-linkbubble-bubble.appsElementsLinkPreview {
            display: none !important;
            max-height: 0px !important;
            overflow: hidden !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
    `;

    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(css);
    } else {
        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    }
})();
