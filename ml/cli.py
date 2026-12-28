"""App command interface"""
from ml.pipeline import LegalRiskPipeline

if __name__ == "__main__":
    pipeline = LegalRiskPipeline()
    clause_input = input("Paste your clause: ")
    clause_type, risk_level = pipeline.analyze(clause_input)
    print(f"Clause type: {clause_type}")
    print(f"Risk Level: {risk_level}")