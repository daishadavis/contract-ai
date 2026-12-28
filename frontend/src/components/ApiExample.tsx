const REPO_URL = 'https://github.com/daishadavis/contract-ai'

const REQUEST = `curl -X POST http://localhost:5001/analyze-file \\
  -F file=@sample-contract.pdf`

const RESPONSE = `{
  "filename": "sample-contract.pdf",
  "pages": 1,
  "segments": [
    {
      "text": "4. Non-Compete. For one year after this Agreement ends, ...",
      "clause_type": "Non-Compete",
      "risk_level": "High",
      "confidence": 0.85,
      "highlighted": true,
      "page": 1,
      "start": 659,
      "end": 802
    }
  ]
}`

export function ApiExample() {
  return (
    <section className="piece-8" id="api" aria-labelledby="api-title">
      <h2 className="heading" id="api-title">Use it from your own code</h2>
      <div className="records api">
        <p>
          Send a PDF to <code>POST /analyze-file</code> as the form field <code>file</code>. Each
          segment is one passage with its clause type, risk level, confidence and page.
          <code> highlighted</code> is false for passages under 50% confidence.
        </p>
        <h3>Request</h3>
        <pre tabIndex={0}><code>{REQUEST}</code></pre>
        <h3>Response (shape)</h3>
        <pre tabIndex={0}><code>{RESPONSE}</code></pre>
        <p>
          Errors: 400 no file, 415 not a PDF, 422 no readable text, 413 over 20 MB or 100,000
          characters. Already have plain text? Send <code>{'{"contract": "..."}'}</code> to{' '}
          <code>POST /analyze-contract</code> for the same segments without page numbers.
        </p>
      </div>
      <div className="action">
        <a className="ts-button ts-button-quiet" href={REPO_URL}>
          View the code on GitHub
        </a>
      </div>
    </section>
  )
}
