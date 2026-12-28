import { useState } from 'react'
import { CLAUSE_TYPE_COUNT, CLAUSE_TYPES, RISK_LEVELS } from '../data/clauseTypes'

export function ClauseTypes() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const matches = RISK_LEVELS.map((level) => ({
    level,
    names: CLAUSE_TYPES[level].filter((name) => name.toLowerCase().includes(q)),
  }))
  const total = matches.reduce((sum, group) => sum + group.names.length, 0)

  return (
    <section className="piece-5" id="types" aria-labelledby="types-title">
      <div className="records">
        <div className="types-head">
          <h2 className="heading" id="types-title">All {CLAUSE_TYPE_COUNT} clause types</h2>
          <label className="search">
            <span>Find a clause type</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="For example, license"
            />
          </label>
        </div>
        <p className="types-count" role="status">
          {q ? `${total} of ${CLAUSE_TYPE_COUNT} match “${query.trim()}”` : 'From the CUAD dataset, grouped by risk.'}
        </p>
        <div className="type-groups">
          {matches.map(({ level, names }) => (
            <div key={level} className="type-group">
              <h3>
                <span className={`swatch hl-${level.toLowerCase()}`} aria-hidden="true" />
                {level} <span className="count">{names.length}</span>
              </h3>
              {names.length > 0 ? (
                <ul>
                  {names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              ) : (
                <p className="none">No match</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
