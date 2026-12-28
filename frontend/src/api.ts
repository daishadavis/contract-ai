import type { RiskLevel } from './data/clauseTypes'

export interface Segment {
  start: number
  end: number
  text: string
  clause_type: string
  risk_level: RiskLevel | 'Unknown'
  confidence: number
  highlighted: boolean
  page: number
}

export interface FileResult {
  filename: string
  pages: number
  segments: Segment[]
}

export class AnalyzeError extends Error {}

export const MAX_UPLOAD_MB = 20

function isPdf(file: File) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export async function analyzeFile(file: File): Promise<FileResult> {
  if (!isPdf(file)) throw new AnalyzeError(`${file.name} isn’t a PDF. Choose a PDF file.`)
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    throw new AnalyzeError(`${file.name} is larger than ${MAX_UPLOAD_MB} MB. Choose a smaller PDF.`)
  }

  const body = new FormData()
  body.append('file', file)

  let response: Response
  try {
    response = await fetch('/analyze-file', { method: 'POST', body })
  } catch {
    throw new AnalyzeError("Can't reach the checker. Start it with python api.py, then try again.")
  }

  if (response.ok) return response.json()

  const messages: Record<number, string> = {
    400: 'No file arrived. Choose the PDF again.',
    413: `This contract is too long to check. Try a PDF under ${MAX_UPLOAD_MB} MB with less than 100,000 characters of text.`,
    415: `${file.name} isn’t a PDF. Choose a PDF file.`,
    422: 'This PDF has no readable text. Scanned pages and password-protected files can’t be checked.',
  }
  // The Vite proxy answers 500/502/504 when the Flask API isn't running.
  throw new AnalyzeError(
    messages[response.status] ??
      `The checker didn't answer (error ${response.status}). Check that python api.py is running, then try again.`,
  )
}
