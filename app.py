from risk.risk_scorer import score_clause
from preprocessing.clause_splitter import preprocessing
from models.bert_classifier import load_saved_model, predict_clause, get_device
import json

def analyze_clause(model, tokenizer, device, clause, id_to_label):
    """Analyze and score a clause"""
    predicted_id = predict_clause(model, tokenizer, clause, device)
    predicted_type = id_to_label[predicted_id]
    
    risk_score = score_clause(predicted_type)
    
    print(f"Clause type: {predicted_type}")
    print(f"Risk level: {risk_score}")


if __name__ == "__main__":
    device = get_device()
    tokenizer, model = load_saved_model()
    model.to(device)
    with open("saved_models/legal_bert_cuad/id_to_label.json") as f:
        raw = json.load(f)
    id_to_label = {int(k): v for k, v in raw.items()}
    clause_input = input("Paste your clause: ")
    analyze_clause(model, tokenizer, device, clause_input, id_to_label)
