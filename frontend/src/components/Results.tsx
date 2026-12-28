import { useEffect, useRef } from 'react'
import type { FileResult } from '../api'
import { RISK_LEVELS, RISK_MEANING, type RiskLevel } from '../data/clauseTypes'
import { ClauseCard } from './ClauseCard'

interface Props {
  result: FileResult
  onCheckAnother: () => void
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

export function Results({ result, onCheckAnother }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const found = result.segments.filter((s) => s.highlighted)
  const unclear = result.segments.length - found.length
  const groups = RISK_LEVELS.map((level) => ({
    level,
    clauses: found.filter((s) => s.risk_level === level),
  }))

  useEffect(() => {
    const heading = headingRef.current
    if (!heading) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    heading.focus({ preventScroll: true })
  }, [result])

  return (
    <section className="results" id="results" aria-labelledby="results-title">
      <header className="results-head">
        <div>
          <h2 id="results-title" ref={headingRef} tabIndex={-1}>
            {result.filename}
          </h2>
          <p className="results-summary">
            {plural(found.length, 'clause')} found on {plural(result.pages, 'page')}
            {unclear > 0 && `. ${plural(unclear, 'passage')} weren’t clear enough to sort and are left out`}
            .
          </p>
        </div>
        <button type="button" className="ts-button ts-button-quiet" onClick={onCheckAnother}>
          Check another contract
        </button>
      </header>

      <ul className="results-counts" aria-label="Clauses by risk level">
        {groups.map(({ level, clauses }) => (
          <li key={level}>
            <a href={`#risk-${level.toLowerCase()}`} className={`count-chip clause-${level.toLowerCase()}`}>
              <span className="count-number">{clauses.length}</span> {level}
            </a>
          </li>
        ))}
      </ul>

      {found.length === 0 ? (
        <p className="results-empty">
          No clause was clear enough to sort. The PDF may be mostly headings, tables or scanned
          pages.
        </p>
      ) : (
        groups.map(({ level, clauses }) => (
          <RiskGroup key={level} level={level} count={clauses.length}>
            {clauses.map((s) => (
              <li key={s.start}>
                <ClauseCard
                  clauseType={s.clause_type}
                  level={level}
                  confidence={s.confidence}
                  page={s.page}
                  text={s.text}
                />
              </li>
            ))}
          </RiskGroup>
        ))
      )}
    </section>
  )
}

function RiskGroup({ level, count, children }: { level: RiskLevel; count: number; children: React.ReactNode }) {
  const id = `risk-${level.toLowerCase()}`
  return (
    <section className="risk-group" id={id} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>
        {level} risk <span className="count">{count}</span>
      </h3>
      <p className="risk-group-meaning">{RISK_MEANING[level]}</p>
      {count > 0 ? <ul className="clause-list">{children}</ul> : <p className="none">None found.</p>}
    </section>
  )
}
