const LIMITS = [
  'Scanned PDFs and password-protected files can’t be read. Tables and multi-column layouts may come out jumbled.',
  'Splitting at sentence ends can cut one clause in two or join two together.',
  'Risk follows the clause type. Two termination clauses get the same color however different their terms are.',
  'Every piece is forced into one of the 41 types. Signature blocks and headings can still be listed if the model is confident.',
  'It flags language to read closely. It isn’t legal advice.',
]

export function Limits() {
  return (
    <section className="piece-6" aria-labelledby="limits-title">
      <h2 className="heading" id="limits-title">What the highlights can’t tell you</h2>
      <ul className="context limits">
        {LIMITS.map((limit) => (
          <li key={limit}>{limit}</li>
        ))}
      </ul>
    </section>
  )
}
