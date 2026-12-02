from flask import Flask, render_template, jsonify
import json
from pathlib import Path

app = Flask(__name__)
CATALOG = Path(__file__).parent / "data" / "catalog.json"

def load_catalog():
    return json.loads(CATALOG.read_text(encoding="utf-8"))

@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/catalog")
def api_catalog():
    return jsonify(load_catalog())

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
