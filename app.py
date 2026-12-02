
from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json
import re

app = Flask(__name__)
DATA_FILE = Path(__file__).parent / "data" / "recipes.json"


def load_recipes():
    """Read the recipe list from our JSON file."""
    with DATA_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)


def save_recipes(recipes):
    """Write the updated recipe list back to JSON."""
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(recipes, file, indent=2, ensure_ascii=False)


def normalise(items):
    """Make ingredient comparisons consistent (case and extra spaces don't matter)."""
    return {re.sub(r"\s+", " ", item.strip().lower()) for item in items if item.strip()}


def rank_recipes(available, max_minutes=None, no_stove=False):
    """
    Compare the user's ingredients with each recipe.
    Score = ingredients available / total ingredients * 100.
    """
    pantry = normalise(available)
    matches = []

    for recipe in load_recipes():
        if max_minutes is not None and recipe["minutes"] > max_minutes:
            continue
        if no_stove and recipe["stove_required"]:
            continue

        needed = normalise(recipe["ingredients"])
        have = needed & pantry
        missing = sorted(needed - pantry)
        score = round((len(have) / len(needed)) * 100) if needed else 0

        matches.append({
            **recipe,
            "score": score,
            "have_count": len(have),
            "total_count": len(needed),
            "missing": missing,
            "can_make": len(missing) == 0
        })

    # Best matches first; if tied, prefer quicker recipes.
    matches.sort(key=lambda item: (-item["score"], item["minutes"], item["name"].lower()))
    return matches


@app.route("/")
def home():
    recipes = load_recipes()
    ingredient_names = sorted({
        ingredient
        for recipe in recipes
        for ingredient in recipe["ingredients"]
    })
    return render_template("index.html", ingredients=ingredient_names)


@app.route("/api/recipes")
def recipes_api():
    available = request.args.get("ingredients", "").split(",")
    max_minutes_text = request.args.get("max_minutes", "")
    max_minutes = int(max_minutes_text) if max_minutes_text.isdigit() else None
    no_stove = request.args.get("no_stove", "false").lower() == "true"

    return jsonify(rank_recipes(available, max_minutes, no_stove))


@app.route("/api/recipes", methods=["POST"])
def add_recipe():
    data = request.get_json(silent=True) or {}
    name = data.get("name", "").strip()
    ingredients = data.get("ingredients", [])
    instructions = data.get("instructions", "").strip()

    if not name or not isinstance(ingredients, list) or not ingredients or not instructions:
        return jsonify({"error": "Please add a name, at least one ingredient, and instructions."}), 400

    try:
        minutes = max(1, int(data.get("minutes", 15)))
    except (TypeError, ValueError):
        return jsonify({"error": "Cooking time must be a number."}), 400

    recipes = load_recipes()
    new_recipe = {
        "id": max((recipe.get("id", 0) for recipe in recipes), default=0) + 1,
        "name": name,
        "emoji": data.get("emoji", "🍓"),
        "description": data.get("description", "A little homemade creation."),
        "minutes": minutes,
        "stove_required": bool(data.get("stove_required", False)),
        "ingredients": [item.strip() for item in ingredients if isinstance(item, str) and item.strip()],
        "instructions": instructions
    }

    if not new_recipe["ingredients"]:
        return jsonify({"error": "Add at least one valid ingredient."}), 400

    recipes.append(new_recipe)
    save_recipes(recipes)
    return jsonify({"message": "Recipe added!", "recipe": new_recipe}), 201


if __name__ == "__main__":
    app.run(debug=True)
