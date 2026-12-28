"""Flask API: send a clause or a contract, get back clause types and risk levels"""
from bisect import bisect_right

from flask import Flask, request, jsonify
from werkzeug.exceptions import RequestEntityTooLarge

from ml.preprocessing.pdf_text import extract_pdf_text

MAX_CONTRACT_CHARS = 100_000
MAX_UPLOAD_MB = 20


def create_app(pipeline=None):
    """Build the Flask app. Pass a pipeline to skip loading the model (tests do)."""
    if pipeline is None:
        from ml.pipeline import LegalRiskPipeline  # slow: loads torch and the model
        pipeline = LegalRiskPipeline()

    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = MAX_UPLOAD_MB * 1024 * 1024

    @app.errorhandler(RequestEntityTooLarge)
    def file_too_large(_error):
        return jsonify({"error": f"file is larger than {MAX_UPLOAD_MB} MB"}), 413

    @app.post("/analyze")
    def analyze():
        data = request.get_json(silent=True) or {}
        clause = data.get("clause")
        if not clause or not clause.strip():
            return jsonify({"error": "clause is missing"}), 400
        clause_type, risk_level = pipeline.analyze(clause)
        return jsonify({"clause_type": clause_type, "risk_level": risk_level})

    @app.post("/analyze-contract")
    def analyze_contract():
        data = request.get_json(silent=True) or {}
        contract = data.get("contract")
        if not isinstance(contract, str) or not contract.strip():
            return jsonify({"error": "contract is missing"}), 400
        if len(contract) > MAX_CONTRACT_CHARS:
            return jsonify({"error": f"contract is longer than {MAX_CONTRACT_CHARS} characters"}), 413
        return jsonify({"segments": pipeline.analyze_contract(contract)})

    @app.post("/analyze-file")
    def analyze_file():
        """Upload a PDF as multipart field "file"; each segment also gets its page number."""
        upload = request.files.get("file")
        if upload is None or not upload.filename:
            return jsonify({"error": "file is missing"}), 400
        if upload.stream.read(5) != b"%PDF-":
            return jsonify({"error": "file is not a PDF"}), 415
        upload.stream.seek(0)

        try:
            text, page_starts = extract_pdf_text(upload.stream)
        except Exception:
            return jsonify({"error": "this PDF couldn't be opened; it may be damaged or password-protected"}), 422
        if not text.strip():
            return jsonify({"error": "no text found in this PDF; scanned pages aren't supported"}), 422
        if len(text) > MAX_CONTRACT_CHARS:
            return jsonify({"error": f"contract text is longer than {MAX_CONTRACT_CHARS} characters"}), 413

        segments = pipeline.analyze_contract(text)
        for segment in segments:
            segment["page"] = bisect_right(page_starts, segment["start"])
        return jsonify({"filename": upload.filename, "pages": len(page_starts), "segments": segments})

    return app


if __name__ == "__main__":
    create_app().run(port=5001)
