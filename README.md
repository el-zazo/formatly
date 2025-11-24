# Formatly – File Format Converter

Formatly is a lightweight, browser-based tool for converting tabular data between multiple formats:

- **CSV**
- **JSON**
- **XLSX / XLS**
- **XML**
- **TXT (tab‑separated)**

It runs entirely in the browser (no backend) and is suitable for quick data conversions, exploratory work, and demo/portfolio purposes.

---

## Features

- **Multi-file upload** via drag & drop or file picker
- **Supported input formats**: `CSV`, `JSON`, `XLSX`, `XLS`, `XML`, `TXT`
- **Multiple target formats per file**
  - Each uploaded file can have several conversion targets at once
- **Duplicate detection**
  - Files are hashed with SHA‑256 to avoid processing the same content multiple times
- **Client-side parsing & conversion**
  - No server required, all processing happens locally in the browser
- **Excel export with large datasets**
  - Automatically splits large datasets across multiple sheets when needed
- **ZIP download**
  - Download one or more converted files packaged as a single ZIP
- **Inline notifications**
  - Non-intrusive toasts for success, warnings, and errors

---

## Tech Stack

- **HTML5** for structure
- **Vanilla JavaScript (ES6)** for application logic
- **Tailwind CSS (via CDN)** for utility-first styling
- **Custom CSS** for components and animations (`styles/base.css`, `styles/components.css`, `styles/animations.css`)
- **External libraries** (loaded via CDN in `index.html`):
  - [`xlsx`](https://github.com/SheetJS/sheetjs) – Excel reading/writing
  - [`jszip`](https://stuk.github.io/jszip/) – ZIP archive creation
  - [`FileSaver.js`](https://github.com/eligrey/FileSaver.js/) – Client-side file download

---

## Project Structure

```text
formatly/
├─ index.html           # Main entry point and layout
├─ scripts/
│  ├─ app.js            # App bootstrap and global event listeners
│  ├─ config.js         # Configuration (formats, limits, etc.)
│  ├─ state.js          # In-memory state management for files & conversions
│  ├─ utils.js          # Utility helpers (hashing, formatting, IDs)
│  ├─ notifications.js  # Toast notification system
│  ├─ parsers.js        # Input parsers for CSV, JSON, XLSX, XML, TXT
│  ├─ converters.js     # Converters from parsed data to target formats
│  ├─ ui.js             # DOM rendering and UI updates
│  ├─ fileHandlers.js   # File-level operations (add/remove/select/clear)
│  └─ conversionActions.js # Conversion workflows and ZIP download
└─ styles/
   ├─ base.css          # Base theme and global styles
   ├─ components.css    # Layout and component styles
   └─ animations.css    # Transitions and animation helpers
```

---

## Getting Started

### 1. Run locally

Because Formatly is a static, client-side app, you can run it in two simple ways:

- **Option A – Open directly in the browser**

  1. Clone or download the repository.
  2. Open `index.html` in a modern browser (Chrome, Edge, Firefox).

- **Option B – Use a simple static server (recommended)**

  This avoids any potential issues with local file URLs.

  - With **Node.js** installed:

    ```bash
    npx serve .
    ```

    Then open the printed URL (e.g. `http://localhost:3000`).

  - Or with **Python 3**:
    ```bash
    python -m http.server 8000
    ```
    Then open `http://localhost:8000` in your browser and navigate to `index.html`.

### 2. Using the app

1. **Upload files**
   - Drag and drop files onto the main drop zone, or click to open the file picker.
2. **Review uploaded files**
   - Each file appears in the list with its current target conversion(s).
3. **Adjust conversions (optional)**
   - Add extra target formats for a file.
   - Change formats or remove conversions, subject to validation rules.
4. **Convert**
   - Select individual conversions or use `Select All`.
   - Click `Convert Selected` to perform the conversions in the browser.
5. **Download**
   - After conversion, choose which outputs to download.
   - Use `Download Selected as ZIP` to get a single archive containing all selected output files.

---

## Design & UX Notes

- Responsive layout optimized for desktop and tablet screens.
- Clean, modern UI built with Tailwind utilities plus small custom CSS.
- Toast notifications give feedback on actions such as:
  - Files added / skipped (duplicates)
  - Invalid actions (e.g. all formats already chosen)
  - Successful conversions and downloads

---

## Limitations & Considerations

- Runs entirely client-side; performance and file size limits depend on the user’s browser and device.
- Designed for **tabular data** where rows can be represented as objects with flat key/value pairs.
- For very large datasets exported to Excel, the app automatically distributes rows across multiple sheets based on a configured limit.

---

## Possible Extensions

This project can be extended with additional features, for example:

- More input/output formats (e.g. SQL, Parquet via a backend, etc.)
- Persistent history of conversions (localStorage or backend)
- Advanced validation and schema inference
- Dark mode and additional theming options

These ideas can be used to demonstrate further work or iterations in a portfolio.
