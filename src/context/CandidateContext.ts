import { createContext } from 'react'
import type { CandidateContextType } from '../types'

export const CandidateContext = createContext<CandidateContextType | null>(null)
