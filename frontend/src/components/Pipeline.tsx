import { PipelineArt } from '../art/PipelineArt'

const STEPS = [
  {
    name: 'Extract',
    text: 'The text is pulled out of the PDF page by page, keeping paragraph breaks. Scanned pages have no text to pull.',
  },
  {
    name: 'Split',
    text: 'The contract is cut at blank lines and sentence ends. Short lead-ins such as “4. Non-Compete.” stay with the sentence after them.',
  },
  {
    name: 'Read',
    text: 'Each piece goes to a DistilBERT model fine-tuned on contract clauses. Anything past 512 tokens is cut off.',
  },
  {
    name: 'Name',
    text: 'The model picks the most likely of 41 clause types and says how sure it is.',
  },
  {
    name: 'Rate',
    text: 'A fixed table turns the clause type into high, medium or low risk.',
  },
  {
    name: 'Sort',
    text: 'Clauses at 50% confidence or more are listed under their risk level, with the page they came from. The rest are left out.',
  },
]

export function Pipeline() {
  return (
    <section className="piece-4" id="how" aria-labelledby="how-title">
      <h2 className="heading" id="how-title">How a contract gets checked</h2>
      <div className="art">
        <PipelineArt />
      </div>
      <ol className="work steps">
        {STEPS.map((step) => (
          <li key={step.name}>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="context">
        Everything runs on the machine where <code>api.py</code> runs. Your PDF isn’t sent anywhere else or kept after the check.
      </p>
    </section>
  )
}
