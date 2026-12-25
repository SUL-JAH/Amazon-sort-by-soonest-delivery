// ==UserScript==
// @name         Amazon UK - Sort by Soonest Delivery
// @namespace    https://amazon.co.uk
// @author       Sulayman Jahangir
// @version      1.0
// @description  Adds floating controls on Amazon UK search pages to sort items by earliest delivery date
// @match        https://amazon.co.uk*
// @match        https://amazon.co.uk*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const MONTHS = {
        jan: 0, january: 0,
        feb: 1, february: 1,
        mar: 2, march: 2,
        apr: 3, april: 3,
        may: 4,
        jun: 5, june: 5,
        jul: 6, july: 6,
        aug: 7, august: 7,
        sep: 8, sept: 8, september: 8,
        oct: 9, october: 9,
        nov: 10, november: 10,
        dec: 11, december: 11
    };

    const originalOrder = new WeakMap();

    function getEarliestTimestamp(card) {
        // Focus on delivery block first, fallback to full card text
        const deliveryBlock = card.querySelector('[data-cy="delivery-recipe"], .s-align-children-center');
        const rawText = (deliveryBlock ? deliveryBlock.innerText : card.innerText) || '';
        const text = rawText.toLowerCase();

        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const dayMs = 86400000;

        if (/\btoday\b/.test(text)) return now.getTime();
        if (/\btomorrow\b/.test(text)) return now.getTime() + dayMs;

        // Find all UK-style dates like "28 Dec", "28 December", or ranges "28 - 30 Dec"
        const dateRegex = /\b(\d{1,2})(?:\s*[-–]\s*\d{1,2})?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/g;
        let earliest = Number.MAX_SAFE_INTEGER;
        let match;

        while ((match = dateRegex.exec(text)) !== null) {
            const day = parseInt(match[1], 10);
            const month = MONTHS[match[2]];
            if (month !== undefined && day >= 1 && day <= 31) {
                let year = now.getFullYear();
                let candidate = new Date(year, month, day);
                // Handle year rollover (e.g., searching in late Dec for Jan delivery)
                if (candidate.getTime() < now.getTime() - dayMs) {
                    candidate = new Date(year + 1, month, day);
                }
                if (candidate.getTime() < earliest) {
                    earliest = candidate.getTime();
                }
            }
        }

        return earliest;
    }

    function recordOriginalOrder(cards) {
        cards.forEach((card, idx) => {
            if (!originalOrder.has(card)) {
                originalOrder.set(card, idx);
            }
        });
    }

    function sortCards(mode) {
        const cards = Array.from(document.querySelectorAll('[data-component-type="s-search-result"]'));
        if (!cards.length) return 0;

        recordOriginalOrder(cards);
        const parent = cards[0].parentElement;

        const sorted = cards.slice().sort((a, b) => {
            if (mode === 'reset') {
                return (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0);
            }
            const tsA = getEarliestTimestamp(a);
            const tsB = getEarliestTimestamp(b);
            return tsA - tsB || (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0);
        });

        sorted.forEach(card => parent.appendChild(card));
        return cards.length;
    }

    function injectControls() {
        const isSearchPage = location.pathname.startsWith('/s') || document.querySelector('[data-component-type="s-search-result"]');
        let box = document.getElementById('amz-uk-delivery-sorter');

        if (!isSearchPage) {
            if (box) box.remove();
            return;
        }
        if (box) return;

        box = document.createElement('div');
        box.id = 'amz-uk-delivery-sorter';
        Object.assign(box.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: '99999',
            display: 'flex',
            gap: '8px',
            backgroundColor: '#232f3e',
            padding: '8px 12px',
            borderRadius: '24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            fontFamily: 'Arial, sans-serif'
        });

        const sortBtn = document.createElement('button');
        sortBtn.textContent = '⚡ Soonest Delivery';
        Object.assign(sortBtn.style, {
            padding: '6px 12px',
            backgroundColor: '#ffd814',
            color: '#0f1111',
            border: 'none',
            borderRadius: '16px',
            fontWeight: 'bold',
            fontSize: '13px',
            cursor: 'pointer'
        });

        const resetBtn = document.createElement('button');
        resetBtn.textContent = 'Reset';
        Object.assign(resetBtn.style, {
            padding: '6px 10px',
            backgroundColor: '#37475a',
            color: '#ffffff',
            border: 'none',
            borderRadius: '16px',
            fontSize: '13px',
            cursor: 'pointer'
        });

        sortBtn.onclick = () => {
            const count = sortCards('soonest');
            sortBtn.textContent = `✓ Sorted (${count})`;
            setTimeout(() => (sortBtn.textContent = '⚡ Soonest Delivery'), 2000);
        };

        resetBtn.onclick = () => {
            sortCards('reset');
            resetBtn.textContent = '✓ Reset';
            setTimeout(() => (resetBtn.textContent = 'Reset'), 1500);
        };

        box.appendChild(sortBtn);
        box.appendChild(resetBtn);
        document.body.appendChild(box);
    }

    injectControls();
    new MutationObserver(injectControls).observe(document.body, { childList: true, subtree: true });
})();
