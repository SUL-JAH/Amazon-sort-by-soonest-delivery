# Amazon UK – Sort by Soonest Delivery

A lightweight browser userscript for **Amazon UK (`amazon.co.uk`)** that adds a floating control bar to search results pages, letting you reorder products by their earliest estimated delivery date with one click.

---

## Features

* **One-Click Delivery Sorting:** Moves items arriving **Today**, **Tomorrow**, or on the earliest calendar date straight to the top of your search results.
* **Smart UK Date Parsing:** Reads standard UK delivery formats (`Today`, `Tomorrow`, `Monday, 28 Dec`, `28 December`, `28 - 30 Dec`, and `Or fastest delivery...`) including year-end rollovers (December to January).
* **Instant Reset:** Restores Amazon's original search order anytime without reloading the page.
* **Zero Tracking:** Runs 100% locally in your browser with no external network requests or telemetry.

---

## Installation

### 1. Install a Userscript Manager
Install one of the following browser extensions if you do not already have one:
* **Chrome / Edge / Brave:** [Tampermonkey](https://tampermonkey.net) or [Violentmonkey](https://github.io)
* **Firefox:** [Violentmonkey](https://github.io) or [Tampermonkey](https://tampermonkey.net)

> **Note for Chrome/Edge Users:** Manifest V3 requires **Developer Mode** to be turned on for userscripts to run. Go to `chrome://extensions` (or `edge://extensions`) and toggle **Developer mode** ON in the top-right corner.

### 2. Add the Script
1. Open your userscript manager's dashboard and click **Create a new script** (or the **`+`** icon).
2. Select all existing template code (`Ctrl + A` / `Cmd + A`) and delete it.
3. Paste the full `amazon-uk-sort-delivery.user.js` script into the editor.
4. Make sure the header includes the wildcard match rules:
   ```javascript
   // @match        https://amazon.co.uk*
   // @match        https://amazon.co.uk*
   ```
5. Press **`Ctrl + S`** (or **`Cmd + S`**) to save.

---

## Usage

1. Go to [Amazon UK](https://amazon.co.uk) and search for any product.
2. Look for the floating dark pill bar in the **bottom-right corner** of the screen.
3. Click **⚡ Soonest Delivery** to sort all loaded items on the current page by earliest arrival.
4. Click **Reset** to return the page to its default listing order.

---

## Limitations

* **Current Page Only:** The script sorts the ~20–60 product cards currently loaded on the active search page rather than Amazon's entire catalogue.
* **Delivery Estimates:** Dates depend on your active delivery postcode and Prime status on Amazon UK. Items without a visible delivery date are placed at the bottom of the list.

---

## License

MIT License — free to use, modify, and share.
