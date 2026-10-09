"""Pipeline for orchestrates everything behind the scenes"""
import joblib
from preprocessing.clause_splitter import preprocessing
from models.baseline import train_model, split_data
from risk.risk_scorer import score_dataframe



def run_pipeline():
    """Pipeline for running AI model"""
    df = preprocessing()
    X_train, X_test, y_train, y_test = split_data(df)
    model = train_model(X_train, y_train)
    joblib.dump(model, "model.pkl")
    final_dataframe = score_dataframe(df)
    return model, final_dataframe


if __name__ == "__main__":
    run_pipeline()
