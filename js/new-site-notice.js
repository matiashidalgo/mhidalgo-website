/*
 * "This site has moved" notice for the archived version of the website.
 * Shows a modal pointing to https://mhidalgo.ar/. When dismissed, it collapses
 * into a slim top bar for the rest of the browser session.
 * No dependencies (runs before jQuery is loaded).
 */
(function () {
    'use strict';

    var NEW_SITE = 'https://mhidalgo.ar/';
    var STORAGE_KEY = 'mh-new-site-notice-dismissed';

    var lang = (document.documentElement.getAttribute('xml:lang') ||
        document.documentElement.getAttribute('lang') || 'es').toLowerCase();
    var isEn = lang.indexOf('en') === 0;

    var t = isEn ? {
        url: NEW_SITE + 'en/',
        title: 'My website has moved',
        body: 'This is an old version of my website and it is no longer updated. ' +
            'You can find my current profile, experience and contact details at the new site.',
        go: 'Go to mhidalgo.ar',
        stay: 'View the old version',
        bar: 'This is an archived version of my website. The new one is at',
        close: 'Close'
    } : {
        url: NEW_SITE,
        title: 'Mi sitio web se mudó',
        body: 'Esta es una versión anterior de mi sitio y ya no se actualiza. ' +
            'Podés encontrar mi perfil, experiencia y datos de contacto actualizados en el nuevo sitio.',
        go: 'Ir a mhidalgo.ar',
        stay: 'Ver la versión anterior',
        bar: 'Esta es una versión archivada de mi sitio. El nuevo está en',
        close: 'Cerrar'
    };

    function isDismissed() {
        try { return window.sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
    }

    function setDismissed() {
        try { window.sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) { /* ignore */ }
    }

    function el(tag, attrs, text) {
        var node = document.createElement(tag);
        for (var k in attrs) {
            if (Object.prototype.hasOwnProperty.call(attrs, k)) { node.setAttribute(k, attrs[k]); }
        }
        if (text) { node.appendChild(document.createTextNode(text)); }
        return node;
    }

    function showBar() {
        if (document.getElementById('mh-moved-bar')) { return; }
        var bar = el('div', { id: 'mh-moved-bar', role: 'region', 'aria-label': t.title });
        bar.appendChild(document.createTextNode(t.bar + ' '));
        bar.appendChild(el('a', { href: t.url }, 'mhidalgo.ar'));
        document.body.insertBefore(bar, document.body.firstChild);
        document.body.className += ' mh-has-moved-bar';
    }

    function showModal() {
        var overlay = el('div', { id: 'mh-moved-overlay' });
        var dialog = el('div', {
            id: 'mh-moved-dialog', role: 'dialog', 'aria-modal': 'true',
            'aria-labelledby': 'mh-moved-title', 'aria-describedby': 'mh-moved-body'
        });
        var closeBtn = el('button', { type: 'button', 'class': 'mh-moved-close', 'aria-label': t.close }, '×');
        var goLink = el('a', { href: t.url, 'class': 'mh-moved-go' }, t.go);
        var stayBtn = el('button', { type: 'button', 'class': 'mh-moved-stay' }, t.stay);
        var actions = el('div', { 'class': 'mh-moved-actions' });

        actions.appendChild(goLink);
        actions.appendChild(stayBtn);
        dialog.appendChild(closeBtn);
        dialog.appendChild(el('h2', { id: 'mh-moved-title' }, t.title));
        dialog.appendChild(el('p', { id: 'mh-moved-body' }, t.body));
        dialog.appendChild(actions);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        function dismiss() {
            setDismissed();
            document.removeEventListener('keydown', onKey);
            overlay.parentNode.removeChild(overlay);
            showBar();
        }

        function onKey(e) {
            if (e.key === 'Escape' || e.keyCode === 27) { dismiss(); }
        }

        closeBtn.addEventListener('click', dismiss);
        stayBtn.addEventListener('click', dismiss);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) { dismiss(); } });
        document.addEventListener('keydown', onKey);
        goLink.focus();
    }

    function init() {
        if (isDismissed()) { showBar(); } else { showModal(); }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
