"""Save the class id to label mapping so the app doesn't reload the dataset."""
import json
import os
from pathlib import Path

OUTPUT_PATH = Path(__file__).resolve().parent / "saved_models" / "legal_bert_cuad" / "id_to_label.json"


def build_id_to_label(df):
    """Map each class id to its label, using native types so json can write it."""
    return {int(k): str(v) for k, v in sorted(zip(df["class_id"], df["label"]))}


def save_id_to_label(id_to_label, path=OUTPUT_PATH):
    """Write the mapping to JSON."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(id_to_label, f, indent=4)


if __name__ == "__main__":
    from ml.data.cuad_loader import load_cuad

    df = load_cuad()
    id_to_label = build_id_to_label(df)
    save_id_to_label(id_to_label)
    print(f"Saved {len(id_to_label)} labels to {OUTPUT_PATH}")
