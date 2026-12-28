import { useRef, useState } from 'react'
import { MAX_UPLOAD_MB } from '../api'
import { CLAUSE_TYPE_COUNT } from '../data/clauseTypes'
import { HeroGround } from '../art/HeroGround'
import { PdfSheet } from '../art/PdfSheet'
import { ClauseCard } from './ClauseCard'
import { Logo, LogoMark } from './Logo'

const REPO_URL = 'https://github.com/daishadavis/contract-ai'

// Real output from checking public/sample-contract.pdf.
const EXAMPLE = [
  { clauseType: 'Termination for Convenience', level: 'High', confidence: 0.96 },
  { clauseType: 'Non-Compete', level: 'High', confidence: 0.85 },
  { clauseType: 'Audit Rights', level: 'Medium', confidence: 0.99 },
  { clauseType: 'Governing Law', level: 'Low', confidence: 0.99 },
] as const

interface Props {
  busy: boolean
  fileName: string | null
  error: string
  onFile: (file: File) => void
}

export function UploadHero({ busy, fileName, error, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function pick() {
    if (!busy) inputRef.current?.click()
  }

  return (
    <section
      className={`ts-courier hero${dragging ? ' is-dragging' : ''}`}
      aria-labelledby="page-title"
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const file = e.dataTransfer.files[0]
        if (file && !busy) onFile(file)
      }}
    >
      <nav className="menu" aria-label="Main">
        <a href="/" rel="home"><Logo /></a>
        <a href="#how">How it works</a>
        <a href="#types">Clause types</a>
        <a href="#api">API</a>
        <a href={REPO_URL} data-ts-keep>GitHub</a>
      </nav>

      <h1 className="title" id="page-title">Find risky clauses in a contract</h1>

      <p className="context">
        Upload a PDF. Each clause is matched to one of {CLAUSE_TYPE_COUNT} clause types and sorted
        into high, medium and low risk.
      </p>

      <div className="action">
        <button type="button" id="upload" className="ts-button" onClick={pick} disabled={busy}>
          {busy ? 'Checking…' : 'Upload a contract'}
        </button>
        <p className="action-note" role="status">
          {error ? (
            <span className="is-error">{error}</span>
          ) : busy && fileName ? (
            `Reading ${fileName}. Long contracts take longer.`
          ) : (
            `PDF up to ${MAX_UPLOAD_MB} MB, or drop it anywhere here.`
          )}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="visually-hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onFile(file)
            e.target.value = ''
          }}
        />
      </div>

      <figure className="other hero-visual">
        <HeroGround className="hero-ground" />
        <div className="app-window" aria-hidden="true">
          <div className="app-bar">
            <span /><span /><span />
            <p className="logo"><LogoMark /> contract-ai</p>
          </div>
          <div className="app-body">
            <p className="app-file">sample-contract.pdf</p>
            <p className="app-summary">13 clauses found on 1 page</p>
            <ul className="app-counts">
              <li className="clause-high"><strong>4</strong> High</li>
              <li className="clause-medium"><strong>2</strong> Medium</li>
              <li className="clause-low"><strong>7</strong> Low</li>
            </ul>
            <div className="app-cards">
              {EXAMPLE.map((item) => (
                <ClauseCard key={item.clauseType} {...item} page={1} />
              ))}
            </div>
          </div>
        </div>
        <PdfSheet className={`hero-pdf${busy ? ' is-busy' : ''}`} />
        <figcaption>Results for the sample contract, 4 of 13 clauses shown</figcaption>
      </figure>

      <div className="drop-overlay" aria-hidden="true">
        <p>Drop the PDF to check it</p>
      </div>
    </section>
  )
}
