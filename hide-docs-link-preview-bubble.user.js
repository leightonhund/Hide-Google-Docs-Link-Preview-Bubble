// ==UserScript==
// @name         Hide Google Docs Link Preview Bubble
// @namespace    https://github.com/leightonhund/Hide-Google-Docs-Link-Preview-Bubble
// @version      1.0
// @description  Hides or collapses the link preview bubble in Google Docs
// @author       DRSHRIMPSTEAKS and Google
// @license      MIT
// @match        https://docs.google.com/*
// @grant        GM_addStyle
// @updateURL    https://raw.githubusercontent.com/leightonhund/Hide-Google-Docs-Link-Preview-Bubble/refs/heads/main/hide-docs-link-preview-bubble.user.js
// @downloadURL  https://raw.githubusercontent.com/leightonhund/Hide-Google-Docs-Link-Preview-Bubble/refs/heads/main/hide-docs-link-preview-bubble.user.js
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
