"""Baseline Model for classifying legal contract clauses."""
import pandas as pd
from data.cuad_loader import load_cuad
from preprocessing.clause_splitter import preprocessing
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

def get_data():
    """Getting our clean data from preprocessing"""
    return preprocessing()

def split_data(df):
    """Splitting data into into train and test sets."""
    x = df['clause']
    y = df['class_id']
    X_train, X_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)
    
    return X_train, X_test, y_train, y_test

def train_model(X_train, y_train):
    """Training our model on the x, y data"""
    model = Pipeline([
        ('tfidf', TfidfVectorizer()),
        ('classifier', LogisticRegression())
    ])
    
    model.fit(X_train, y_train)
    
    return model

def evaluate_model(model, X_test, y_test):
    """Testing the model against the test data."""
    predictions = model.predict(X_test)
    print(classification_report(y_test, predictions, zero_division=0))
    

if __name__ == '__main__':
    df = get_data()                                    # save the output
    X_train, X_test, y_train, y_test = split_data(df) # save the output
    model = train_model(X_train, y_train)              # save the output
    evaluate_model(model, X_test, y_test)              # no need to save this one