import { useState } from 'react'
import { analyzeFile, AnalyzeError, type FileResult } from './api'
import { UploadHero } from './components/UploadHero'
import { Results } from './components/Results'
import { RiskLevels } from './components/RiskLevels'
import { Sample, SAMPLE_PDF } from './components/Sample'
import { Pipeline } from './components/Pipeline'
import { ClauseTypes } from './components/ClauseTypes'
import { Limits } from './components/Limits'
import { DataModel } from './components/DataModel'
import { ApiExample } from './components/ApiExample'
import { CtaBand } from './components/CtaBand'
import { Logo } from './components/Logo'

const REPO_URL = 'https://github.com/daishadavis/contract-ai'

export default function App() {
  const [busy, setBusy] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [result, setResult] = useState<FileResult | null>(null)

  async function check(file: File) {
    setBusy(true)
    setFileName(file.name)
    setError('')
    try {
      setResult(await analyzeFile(file))
    } catch (err) {
      setError(err instanceof AnalyzeError ? err.message : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  async function checkSample() {
    const response = await fetch(SAMPLE_PDF)
    const blob = await response.blob()
    check(new File([blob], 'sample-contract.pdf', { type: 'application/pdf' }))
  }

  function uploadFromAnywhere() {
    const button = document.querySelector<HTMLButtonElement>('#upload')
    button?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    })
    button?.focus({ preventScroll: true })
    button?.click()
  }

  function checkAnother() {
    const hero = document.getElementById('page-title')
    hero?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
    document.querySelector<HTMLButtonElement>('.ts-courier .ts-button')?.focus({ preventScroll: true })
  }

  return (
    <>
      <a className="skip-link" href="#upload">Skip to upload</a>
      <main>
        <UploadHero busy={busy} fileName={fileName} error={error} onFile={check} />
        {result && <Results result={result} onCheckAnother={checkAnother} />}

        <div className="ts-flow">
          <RiskLevels />
          <Sample busy={busy} onCheck={checkSample} />
          <Pipeline />
          <ClauseTypes />
          <Limits />
          <DataModel />
          <ApiExample />
        </div>
        <CtaBand onUpload={uploadFromAnywhere} />
      </main>
      <footer className="site-footer">
        <a href="/" className="footer-logo"><Logo /></a>
        <p>Flags clauses to read closely. It isn’t legal advice.</p>
        <p>
          <a href={REPO_URL}>Source on GitHub</a> · Set in Figtree (
          <a href="/OFL.txt">SIL Open Font License</a>)
        </p>
      </footer>
    </>
  )
}
