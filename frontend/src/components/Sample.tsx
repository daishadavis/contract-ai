import sample from '../data/sample.txt?raw'

export const SAMPLE_PDF = '/sample-contract.pdf'

interface Props {
  busy: boolean
  onCheck: () => void
}

export function Sample({ busy, onCheck }: Props) {
  return (
    <section className="piece-3" aria-labelledby="sample-title">
      <h2 className="heading" id="sample-title">Try it with a sample contract</h2>
      <pre className="work sample-text" tabIndex={0} aria-label="Sample contract text">
        {sample}
      </pre>
      <div className="action">
        <button type="button" className="ts-button ts-button-quiet" onClick={onCheck} disabled={busy}>
          Check the sample
        </button>
        <a href={SAMPLE_PDF} download>Download the sample PDF</a>
        <p>Written for this page. It isn’t a real agreement.</p>
      </div>
    </section>
  )
}
