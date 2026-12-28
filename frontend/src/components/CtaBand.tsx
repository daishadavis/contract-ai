import { PdfSheet } from '../art/PdfSheet'

export function CtaBand({ onUpload }: { onUpload: () => void }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-copy">
        <h2 id="cta-title">Read the risky parts first</h2>
        <p>Upload a contract and see which clauses to look at before you sign.</p>
        <button type="button" className="ts-button cta-button" onClick={onUpload}>
          Upload a contract
        </button>
      </div>
      <PdfSheet className="cta-pdf" />
    </section>
  )
}
