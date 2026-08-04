;(function () {
    'use strict';

    // Progressive enhancement flag: the work cards render expanded by default
    // so their content survives without JS; this class lets the CSS collapse
    // them only once the script has actually run.
    document.documentElement.classList.add('js');

    /* ---------- Mobile menu ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('nav');

    function setMenu(open) {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            setMenu(toggle.getAttribute('aria-expanded') !== 'true');
        });

        // Close on link click
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setMenu(false); });
        });

        // Close on Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                toggle.focus();
            }
        });

        // Close on outside tap
        document.addEventListener('click', function (e) {
            if (toggle.getAttribute('aria-expanded') === 'true' &&
                !nav.contains(e.target) && !toggle.contains(e.target)) {
                setMenu(false);
            }
        });
    }

    /* ---------- Expandable work cards ---------- */
    function toggleCard(card, header, open) {
        card.classList.toggle('open', open);
        header.setAttribute('aria-expanded', String(open));
        var detail = document.getElementById(header.getAttribute('aria-controls'));
        if (detail) detail.setAttribute('aria-hidden', String(!open));
    }

    var headers = document.querySelectorAll('.work-card-header');
    headers.forEach(function (header) {
        var card = header.closest('.work-card');
        // Collapse by default now that JS drives the disclosure, syncing the
        // ARIA state away from the expanded no-JS baseline.
        toggleCard(card, header, false);
        header.addEventListener('click', function () {
            toggleCard(card, header, !card.classList.contains('open'));
        });
    });

    /* ---------- Featured card (itsme) fold ---------- */
    var featured = document.querySelector('.work-featured');
    var featuredHeader = document.querySelector('.work-featured-header');
    if (featured && featuredHeader) {
        featuredHeader.addEventListener('click', function () {
            var open = !featured.classList.contains('open');
            featured.classList.toggle('open', open);
            featuredHeader.setAttribute('aria-expanded', String(open));
            var detail = document.getElementById(featuredHeader.getAttribute('aria-controls'));
            if (detail) detail.setAttribute('aria-hidden', String(!open));
        });
    }

    /* ---------- Dynamic copyright year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}());
