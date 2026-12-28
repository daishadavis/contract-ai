# contract-ai

Upload a contract as a PDF and see its risky clauses first. A fine-tuned DistilBERT model sorts each clause into one of the 41 clause types from the [CUAD](https://huggingface.co/datasets/dvgodoy/CUAD_v1_Contract_Understanding_clause_classification) dataset. A fixed lookup then gives each type a risk level:

| Level  | Meaning                           | Types | Examples |
|--------|-----------------------------------|-------|----------|
| High   | One-sided or dangerous            | 8     | Termination for Convenience, Uncapped Liability, Non-Compete |
| Medium | Unusual but not dangerous         | 10    | Change of Control, Audit Rights, Minimum Commitment |
| Low    | Standard, balanced language       | 23    | Governing Law, Parties, Notice Period to Terminate Renewal |

The full list is `risk_map` in `ml/risk/risk_scorer.py`.

> This is a learning project, not legal advice. The risk level depends only on the predicted clause type, not on the exact wording.

## How it works

1. **Read the PDF.** pdfplumber extracts the text and adds a blank line wherever the line spacing jumps, so paragraphs survive. It also records where each page starts.
2. **Split into clauses.** The text is split at blank lines and sentence ends. Short lead-ins like "1. Term." stay attached to the sentence after them, and abbreviations such as "Inc." don't cause a split.
3. **Classify.** Each piece goes through the model in batches, truncated to 512 tokens. A softmax over the outputs gives the predicted type and a confidence score.
4. **Score.** The type is looked up in the risk map. Pieces with confidence below 0.5 (`MIN_CONFIDENCE` in `ml/pipeline.py`), or with no risk level, are not highlighted.
5. **Show.** The web page lists the highlighted clauses grouped by High, Medium and Low, with their page numbers.

## Project layout

```
ml/            model code
  data/          load the CUAD dataset from Hugging Face
  preprocessing/ text cleaning, contract splitting, PDF text extraction
  models/        TF-IDF + logistic regression baseline, DistilBERT classifier
  risk/          clause type → risk level
  pipeline.py    LegalRiskPipeline: load the model, analyze a clause or a contract
  cli.py         paste a clause in the terminal
  save_labels.py write saved_models/legal_bert_cuad/id_to_label.json
api/app.py     Flask API
tests/         pytest suite (does not load the model)
frontend/      React + TypeScript landing page with PDF upload (Vite)
```

## Setup

You need Python 3.13 and Node.js.

```bash
python -m venv .venv            # or: uv venv
source .venv/bin/activate
pip install -r requirements.txt # or: uv pip install -r requirements.txt

cd frontend && npm install
```

### Model files

The trained model is not in the repo (`saved_models/` is gitignored). Put it in `ml/saved_models/legal_bert_cuad/`: the weights and tokenizer files saved with `save_pretrained`, plus `id_to_label.json`. To regenerate `id_to_label.json` from the dataset, run:

```bash
python -m ml.save_labels
```

The training code is `train_bert` in `ml/models/bert_classifier.py`: `distilbert-base-uncased`, 3 epochs, AdamW with learning rate 2e-5, batch size 8. No script in the repo runs it and saves the result yet.

## Running

Run Python commands from the repo root.

```bash
python -m api.app          # API on http://localhost:5001
cd frontend && npm run dev # web page on http://localhost:5173
```

The Vite dev server forwards `/analyze*` requests to the API. To use an API on another port, run `API_URL=http://localhost:5002 npm run dev`.

Other commands:

```bash
python -m ml.cli                     # classify one pasted clause
python -m ml.models.baseline         # train and evaluate the TF-IDF baseline
python -m ml.models.bert_classifier  # predict one sample clause with the saved model
```

Loading the model can take a while. Set `HF_HUB_OFFLINE=1` to skip Hugging Face Hub lookups.

## API

| Endpoint | Body | Returns |
|----------|------|---------|
| `POST /analyze` | JSON `{"clause": "..."}` | `{"clause_type", "risk_level"}` |
| `POST /analyze-contract` | JSON `{"contract": "..."}`, up to 100,000 characters | `{"segments": [...]}` |
| `POST /analyze-file` | multipart field `file`, a PDF up to 20 MB | `{"filename", "pages", "segments": [...]}` |

```bash
curl -F file=@frontend/public/sample-contract.pdf localhost:5001/analyze-file
```

One segment from the sample contract:

```json
{
  "start": 382,
  "end": 509,
  "text": "2. Termination. Either party may terminate this Agreement at any time, for any reason or no\nreason, on 10 days' written notice.",
  "clause_type": "Termination For Convenience",
  "risk_level": "High",
  "confidence": 0.9596,
  "highlighted": true,
  "page": 1
}
```

`start` and `end` are character offsets into the extracted text. Errors come back as `{"error": "..."}`:

| Status | When |
|--------|------|
| 400 | Missing or empty clause, contract or file |
| 413 | Text over 100,000 characters, or file over 20 MB |
| 415 | The file is not a PDF |
| 422 | The PDF can't be opened, or has no text (scanned pages aren't supported) |

## Tests and checks

```bash
pytest                          # Python tests
cd frontend && npm run lint     # oxlint
cd frontend && npm run build    # type-check and build
```

The API tests use a fake pipeline through `create_app(pipeline)`, so they run in about a second without the model.

## Sample contract

`frontend/public/sample-contract.pdf` is a made-up services agreement between two fictional companies, used for the demo and the tests. Its source text is `frontend/src/data/sample.txt`.

## Credits

- Dataset: CUAD v1 (Contract Understanding Atticus Dataset), clause-classification version on Hugging Face.
- Base model: [distilbert-base-uncased](https://huggingface.co/distilbert-base-uncased).
- Font: Figtree, under the SIL Open Font License (`frontend/public/OFL.txt`).
