import pandas as pd
from datasets import load_dataset

def load_cuad():
    """Loads and explores the CUAD labeled clause dataset from Hugging Face."""
    # Load the CUAD dataset from Hugging Face
    print("Load CUAD dataset...")
    dataset = load_dataset("dvgodoy/CUAD_v1_Contract_Understanding_clause_classification") 

        
    #Convert into a DataFrame
    df = pd.DataFrame(dataset["train"])
    
    #Explore It
    # print("\n --- Data Shape ---")
    # print(df.shape) # rows and columns
    
    # print("\n --- Columns ---")
    # print(df.columns.tolist())
    
    # print("\n --- First 3 rows ---")
    # print(df.head(3))
    
    # print("\n --- Data types ---")
    # print(df.dtypes)
    
    # print("\n --- First row ---")
    # print(df.iloc[0])
    
    return df


if __name__ == "__main__":
    df = load_cuad()