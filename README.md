# Pantry & Recipe Alchemist

## IMPORTANT: Run this as a Flask app, not with VS Code Live Server

This HTML uses Flask template syntax (`url_for` and `{{ ... }}`), so opening
`index.html` directly or using Live Server will not run the Python backend
or resolve the CSS/JavaScript paths.

## Correct folder structure

```text
pantry_recipe_alchemist_fixed/
├── app.py
├── requirements.txt
├── run_windows.bat
├── data/
│   └── recipes.json
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Run on Windows in VS Code

1. Extract this folder.
2. In VS Code choose **File → Open Folder** and select `pantry_recipe_alchemist_fixed`.
3. Open **Terminal → New Terminal**.
4. Run:

   ```powershell
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   python -m pip install -r requirements.txt
   python app.py
   ```

   If PowerShell blocks activation, skip the activation command and run:

   ```powershell
   .venv\Scripts\python.exe -m pip install -r requirements.txt
   .venv\Scripts\python.exe app.py
   ```

5. Wait until the terminal says the server is running, then open
   **http://127.0.0.1:5000** in your browser.
6. Keep the terminal open while using the site. Press `Ctrl+C` to stop it.

You can alternatively double-click `run_windows.bat`; it creates a virtual
environment, installs Flask and starts the app.

## Why Live Server showed plain HTML

Live Server serves static files only. It does not execute Python or Flask's
Jinja template expressions. Flask must serve the page so it can process
`url_for(...)` and load assets from the `static/` folder.

## Features

- Select ingredients in the pantry.
- Rank recipes by ingredient match percentage.
- Show missing ingredients.
- Filter by cooking time and stove requirement.
- Expand recipe instructions.
- Add custom recipes, saved to `data/recipes.json`.
