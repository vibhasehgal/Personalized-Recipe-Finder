
# Personalized Recipe Recommendation System

A Flask-based web application that helps users find recipes using the ingredients they already have.

Instead of searching for recipes manually, users can select available ingredients and receive matching recipe suggestions. The application also displays missing ingredients, helping users decide what they can prepare.

## Key Features

- **Ingredient Selection:** Select ingredients available in your kitchen.
- **Recipe Recommendations:** Find recipes that match the selected ingredients.
- **Missing Ingredients:** See which additional ingredients are needed for a recipe.
- **Recipe Matching:** Recipes are matched and ranked according to ingredient availability.
- **Cooking Filters:** Filter recipes based on preparation time and cooking requirements.
- **Custom Recipe Data:** Recipe information is stored in a JSON file.

## How It Works

1. The user selects ingredients from the available ingredient list.
2. The frontend sends the selected ingredients to the Flask backend.
3. Python compares the selected ingredients with each recipe's ingredients.
4. Matching and missing ingredients are identified.
5. Recipes are ranked and displayed to the user.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Recipe matching and backend logic |
| Flask | Web application framework |
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | User interaction and frontend functionality |
| JSON | Recipe database |

## Project Structure

```text
├── app.py
├── requirements.txt
├── run_windows.bat
├── README.md
├── .gitignore
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
└── data/
    └── recipes.json
```

## Running the Project Locally

1. Clone this repository.
2. Open the project folder in VS Code.
3. Create a virtual environment:

```bash
python -m venv .venv
```

4. Install the dependencies:

```bash
pip install -r requirements.txt
```

5. Run the Flask application:

```bash
python app.py
```

6. Open `http://127.0.0.1:5000` in your browser.

## Project Objective

The goal of this project is to simplify meal discovery by connecting available kitchen ingredients with suitable recipes, reducing the need to search through recipes one by one.
