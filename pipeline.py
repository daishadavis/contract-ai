"""Pipeline: clause text in, clause type and risk level out."""
import json
from models.bert_classifier import load_saved_model, predict_clause, get_device
from risk.risk_scorer import score_clause


class LegalRiskPipeline:
    def __init__(self):
        self.device = get_device()
        self.tokenizer, self.model = load_saved_model()
        self.model.to(self.device)
        with open("saved_models/legal_bert_cuad/id_to_label.json") as f:
            raw = json.load(f)
        self.id_to_label = {int(k): v for k, v in raw.items()}
    
    def analyze(self, clause):
        """Return Clause type and risk level for one clause"""
        predicted_id = predict_clause(self.model, self.tokenizer, clause, self.device)
        clause_type = self.id_to_label[predicted_id]
        risk_level = score_clause(clause_type)
        
        return clause_type, risk_level
        
    
