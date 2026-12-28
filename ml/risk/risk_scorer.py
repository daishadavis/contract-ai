"""Risk scorer for clauses"""
import pandas as pd

risk_map = {
    # High risk — one-sided or dangerous
    "Termination for Convenience": "High",
    "Uncapped Liability": "High",
    "IP Ownership Assignment": "High",
    "Non-Compete": "High",
    "Exclusivity": "High",
    "Non-Disparagement": "High",
    "Unlimited/All-You-Can-Eat-License": "High",
    "Cap on Liability": "High",
    # Medium risk — unusual but not dangerous
    "Most Favored Nation": "Medium",
    "Audit Rights": "Medium",
    "Price Restrictions": "Medium",
    "Minimum Commitment": "Medium",
    "Volume Restriction": "Medium",
    "Change of Control": "Medium",
    "Anti-Assignment": "Medium",
    "Revenue/Profit Sharing": "Medium",
    "Joint IP Ownership": "Medium",
    "Irrevocable or Perpetual License": "Medium",
    # Low risk — standard balanced language
    "Governing Law": "Low",
    "Parties": "Low",
    "Agreement Date": "Low",
    "Effective Date": "Low",
    "Expiration Date": "Low",
    "Notice Period to Terminate Renewal": "Low",
    "Warranty Duration": "Low",
    "Insurance": "Low",
    "Covenant Not to Sue": "Low",
    "Third Party Beneficiary": "Low",
    "Liquidated Damages": "Low",
    "License Grant": "Low",
    "Non-Transferable License": "Low",
    "Affiliate License-Licensee": "Low",
    "Affiliate License-Licensor": "Low",
    "Rofr/Rofo/Rofn": "Low",
    "Post-Termination Services": "Low",
    "Source Code Escrow": "Low",
    "Competitive Restriction Exception": "Low",
    "No-Solicit of Employees": "Low",
    "No-Solicit of Customers": "Low",
    "Renewal Term": "Low",
    "Document Name": "Low",

}


def score_clause(clause_type):
    """Function to Map clause type to risk level"""
    for key in risk_map:
        if key.lower() == clause_type.lower():
            return risk_map[key]
    return "Unknown"

def score_dataframe(df):
    """Applying score_clause to every row in label column"""
    df["risk_level"] = df["label"].apply(score_clause)
    
    return df


if __name__ == "__main__":
    from ml.preprocessing.clause_splitter import preprocessing

    df = preprocessing()
    scored_df = score_dataframe(df)
    print(scored_df[["clause", "label", "risk_level"]].head(5))
    