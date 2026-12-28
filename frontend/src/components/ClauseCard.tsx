import { displayName, type RiskLevel } from '../data/clauseTypes'

interface Props {
  clauseType: string
  level: RiskLevel
  confidence?: number
  page?: number
  text?: string
}

/** One clause, colored by its risk level. */
export function ClauseCard({ clauseType, level, confidence, page, text }: Props) {
  return (
    <article className={`clause clause-${level.toLowerCase()}`}>
      <header className="clause-head">
        <h4 className="clause-type">{displayName(clauseType)}</h4>
        <p className="clause-level">{level} risk</p>
      </header>
      {text && <p className="clause-text">{text}</p>}
      {confidence !== undefined && (
        <p className="clause-meta">
          {Math.round(confidence * 100)}% confident
          {page !== undefined && <> · Page {page}</>}
        </p>
      )}
    </article>
  )
}
