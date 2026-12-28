import json

import pandas as pd

from ml.save_labels import build_id_to_label, save_id_to_label


def test_build_id_to_label_is_sorted_with_native_types():
    df = pd.DataFrame({"class_id": [2, 0, 1, 0], "label": ["Non-Compete", "Parties", "Governing Law", "Parties"]})
    mapping = build_id_to_label(df)
    assert mapping == {0: "Parties", 1: "Governing Law", 2: "Non-Compete"}
    assert list(mapping) == [0, 1, 2]
    assert all(type(k) is int for k in mapping)


def test_save_writes_json(tmp_path):
    path = tmp_path / "nested" / "id_to_label.json"
    save_id_to_label({0: "Parties"}, path=str(path))
    assert json.loads(path.read_text()) == {"0": "Parties"}
