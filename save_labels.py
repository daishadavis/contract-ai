"""Save the class id to label mapping so the app doesn't reload the dataset."""
import json
from data.cuad_loader import load_cuad

df = load_cuad()
id_to_label = dict(zip(df["class_id"], df["label"]))