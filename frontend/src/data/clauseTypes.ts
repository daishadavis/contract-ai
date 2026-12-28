// Copied from risk/risk_scorer.py (risk_map). Keep the two in sync.
export type RiskLevel = 'High' | 'Medium' | 'Low'

export const RISK_LEVELS: RiskLevel[] = ['High', 'Medium', 'Low']

// Descriptions from the comments in risk/risk_scorer.py.
export const RISK_MEANING: Record<RiskLevel, string> = {
  High: 'One-sided or dangerous',
  Medium: 'Unusual but not dangerous',
  Low: 'Standard, balanced language',
}

export const CLAUSE_TYPES: Record<RiskLevel, string[]> = {
  High: [
    'Termination for Convenience',
    'Uncapped Liability',
    'IP Ownership Assignment',
    'Non-Compete',
    'Exclusivity',
    'Non-Disparagement',
    'Unlimited/All-You-Can-Eat-License',
    'Cap on Liability',
  ],
  Medium: [
    'Most Favored Nation',
    'Audit Rights',
    'Price Restrictions',
    'Minimum Commitment',
    'Volume Restriction',
    'Change of Control',
    'Anti-Assignment',
    'Revenue/Profit Sharing',
    'Joint IP Ownership',
    'Irrevocable or Perpetual License',
  ],
  Low: [
    'Governing Law',
    'Parties',
    'Agreement Date',
    'Effective Date',
    'Expiration Date',
    'Notice Period to Terminate Renewal',
    'Warranty Duration',
    'Insurance',
    'Covenant Not to Sue',
    'Third Party Beneficiary',
    'Liquidated Damages',
    'License Grant',
    'Non-Transferable License',
    'Affiliate License-Licensee',
    'Affiliate License-Licensor',
    'Rofr/Rofo/Rofn',
    'Post-Termination Services',
    'Source Code Escrow',
    'Competitive Restriction Exception',
    'No-Solicit of Employees',
    'No-Solicit of Customers',
    'Renewal Term',
    'Document Name',
  ],
}

const DISPLAY_NAMES = new Map(
  Object.values(CLAUSE_TYPES)
    .flat()
    .map((name) => [name.toLowerCase(), name]),
)

/** The model returns title-cased labels ("Ip Ownership Assignment"); show the risk_map spelling. */
export function displayName(clauseType: string): string {
  return DISPLAY_NAMES.get(clauseType.toLowerCase()) ?? clauseType
}

export const CLAUSE_TYPE_COUNT = Object.values(CLAUSE_TYPES).flat().length
