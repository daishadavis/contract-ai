"""App command interface"""
from pipeline import run_pipeline
from risk.risk_scorer import score_clause

def analyze_clause(model, clause, id_to_label):
    """Analyze and score a clause"""
    predicted_id = model.predict([clause])[0]
    predicted_type = id_to_label[predicted_id]
    
    risk_score = score_clause(predicted_type)
    
    print(f"Clause type: {predicted_type}")
    print(f"Risk level: {risk_score}")


if __name__ == "__main__":
    print("Training Model...")
    model, df = run_pipeline()
    id_to_label = dict(zip(df["class_id"], df["label"]))
    clause_input = input("Paste your clause: ")
    analyze_clause(model, clause_input, id_to_label)
