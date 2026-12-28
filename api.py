"""Flask API: send a clause, get back its type and risk level"""

from flask import Flask, request, jsonify
from pipeline import LegalRiskPipeline

app = Flask(__name__)
pipeline = LegalRiskPipeline()

@app.post("/analyze")
def analyze():
    data = request.get_json(silent=True) or  {}
    clause = data.get("clause")
    if not clause or not clause.strip():
        return jsonify({"error": "clause is missing"}), 400
    clause_type, risk_level = pipeline.analyze(clause)
    return jsonify({"clause_type": clause_type, "risk_level": risk_level})

if __name__ == "__main__":
    app.run(port=5001)

    