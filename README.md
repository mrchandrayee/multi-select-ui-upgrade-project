# Multi Select UI Upgrade — Runnable Project

A functional recreation of the uploaded video **“Multi Select UI Upgrade — HTML | CSS | JS”**.

## Features
- Basic multi-select with removable purple chips.
- Dropdown list with live search and checkbox selection.
- Premium custom multi-select with categorized technology cards.
- Frontend and Backend groups with technology icons and descriptions.
- Selected-state checkbox styling.
- Search across technology name, category and description.
- Clear and Apply actions.
- Click outside the dropdown to close it.
- Responsive layout for mobile and desktop.

## Run
No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
multi-select-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source-video extraction note
The uploaded video shows small editor panels beneath the UI, but the code text is too tiny
to transcribe character-by-character with confidence. This project is a complete working
recreation of the visible UI and behavior, not a byte-for-byte extraction of the original
creator's source files. Visible labels, technology choices, categories and interactions
have been followed.

## Customization
Edit the `TECHNOLOGIES` array in `js/app.js` to add, remove or rename technologies.
Each item has `name`, `category`, `description` and Font Awesome `icon` fields.
