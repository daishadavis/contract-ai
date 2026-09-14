"""Preprocessing and cleaning the data to train our model"""
import pandas as pd
from data.cuad_loader import load_cuad
import re


def clean_text(text):
    """Clean and normalize text"""
    clean = text.lower()
    clean = re.sub(r'[^a-zA-Z0-9\s]', '', clean)
    clean = clean.strip()
    return clean

def drop_columns(df):
    """Remove columns we don't need from our dataset"""
    new_df = df.drop(columns=['file_name', 'pages', 'start_at', 'end_at'])
    return new_df

def preprocessing():
    """Processing data"""
    df = load_cuad()
    new_df = drop_columns(df).copy()
    new_df["clause"] = new_df["clause"].apply(clean_text)
    
    return new_df



if __name__ == "__main__":
    df = preprocessing()
    print(df.head(3))
    print(df.shape)