import { ModelArt } from '../art/ModelArt'

const DATASET_URL =
  'https://huggingface.co/datasets/dvgodoy/CUAD_v1_Contract_Understanding_clause_classification'

export function DataModel() {
  return (
    <section className="piece-7" aria-labelledby="model-title">
      <div className="work band">
        <div className="band-intro">
          <h2 id="model-title">The data and the model</h2>
          <ModelArt className="model-art" />
        </div>
        <dl className="facts">
          <div>
            <dt>Training data</dt>
            <dd>
              <a href={DATASET_URL}>CUAD v1 clause classification</a>, labeled clauses from real
              commercial contracts, on Hugging Face
            </dd>
          </div>
          <div>
            <dt>Model</dt>
            <dd>distilbert-base-uncased, fine-tuned for 41 clause types</dd>
          </div>
          <div>
            <dt>Training settings in the code</dt>
            <dd>3 epochs, batches of 8, learning rate 2e-5</dd>
          </div>
          <div>
            <dt>Baseline</dt>
            <dd>An earlier TF-IDF and logistic regression model, kept in models/baseline.py</dd>
          </div>
        </dl>
      </div>
      <p className="context">
        Risk levels aren’t learned. They come from a hand-written table in risk/risk_scorer.py.
      </p>
    </section>
  )
}
