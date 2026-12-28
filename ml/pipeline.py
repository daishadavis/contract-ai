"""Pipeline: clause text in, clause type and risk level out."""
import json
from ml.models.bert_classifier import MODEL_DIR, load_saved_model, predict_clause, predict_clauses, get_device
from ml.preprocessing.clause_splitter import split_contract
from ml.risk.risk_scorer import score_clause

# Pieces the model is less sure about than this are marked highlighted=False.
MIN_CONFIDENCE = 0.5


class LegalRiskPipeline:
    def __init__(self):
        self.device = get_device()
        self.tokenizer, self.model = load_saved_model()
        self.model.to(self.device)
        with open(MODEL_DIR / "id_to_label.json") as f:
            raw = json.load(f)
        self.id_to_label = {int(k): v for k, v in raw.items()}

    def analyze(self, clause):
        """Return Clause type and risk level for one clause"""
        predicted_id = predict_clause(self.model, self.tokenizer, clause, self.device)
        clause_type = self.id_to_label[predicted_id]
        risk_level = score_clause(clause_type)

        return clause_type, risk_level

    def analyze_contract(self, text, min_confidence=MIN_CONFIDENCE):
        """Split a contract into pieces and classify each one.

        Each segment has character offsets into `text` and the piece's own text.
        """
        spans = split_contract(text)
        pieces = [text[start:end] for start, end in spans]
        predictions = predict_clauses(self.model, self.tokenizer, pieces, self.device)

        segments = []
        for (start, end), (class_id, confidence) in zip(spans, predictions):
            clause_type = self.id_to_label[class_id]
            risk_level = score_clause(clause_type)
            segments.append({
                "start": start,
                "end": end,
                "text": text[start:end],
                "clause_type": clause_type,
                "risk_level": risk_level,
                "confidence": round(confidence, 4),
                "highlighted": confidence >= min_confidence and risk_level != "Unknown",
            })
        return segments
