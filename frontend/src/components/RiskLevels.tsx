import { CLAUSE_TYPES, RISK_LEVELS, RISK_MEANING } from '../data/clauseTypes'

const EXAMPLES = { High: 3, Medium: 3, Low: 3 }

export function RiskLevels() {
  return (
    <section className="piece-2" aria-labelledby="levels-title">
      <h2 className="heading" id="levels-title">What the colors mean</h2>
      <ul className="work level-list">
        {RISK_LEVELS.map((level) => (
          <li key={level} className="level">
            <span className={`hl hl-${level.toLowerCase()} level-name`}>{level} risk</span>
            <span className="level-meaning">{RISK_MEANING[level]}</span>
          </li>
        ))}
      </ul>
      <dl className="other level-examples">
        {RISK_LEVELS.map((level) => (
          <div key={level}>
            <dt>{level}</dt>
            <dd>{CLAUSE_TYPES[level].slice(0, EXAMPLES[level]).join(', ')}, and more</dd>
          </div>
        ))}
      </dl>
      <p className="context">
        The color comes from the clause type, not the exact wording. A non-compete is always red,
        even a mild one. Passages the model isn’t at least 50% sure about are left out of the results.
      </p>
    </section>
  )
}
