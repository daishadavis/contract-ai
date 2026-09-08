import pandas as pd
from datasets import load_dataset

def extract_text(pdf_obj):
    """Exract text from a pdfplumber PDF object"""
    try:
        text = ""
        for page in pdf_obj.pages:
            text += page.extract_text() or ""
        return text.strip()
    except Exception:
        return

def load_cuad():
    # Load the CUAD dataset from Hugging Face
    print("Load CUAD dataset...")
    dataset = load_dataset("theatticusproject/cuad", verification_mode="no_checks") 
    
    print("Extracting text from PDFs (this may take a minute)...")
    records = []
    for row in dataset["train"]:
        text = extract_text(row["pdf"])
        records.append({"text": text})
        
    #Convert into a DataFrame
    df = pd.DataFrame(records)
    
    #Explore It
    print("\n --- Data Shape ---")
    print(df.shape) # rows and columns
    
    print("\n --- Columns ---")
    print(df.columns.tolist())
    
    print("\n --- First 3 rows ---")
    print(df.head(3))
    
    print("\n --- Data types ---")
    print(df.dtypes)
    
    return df


if __name__ == "__main__":
    df = load_cuad()