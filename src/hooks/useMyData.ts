import { useContext } from 'react'
import { CandidateContext } from '../context/CandidateContext'

export default function useCandidateContext() {
  const ctx = useContext(CandidateContext)
  if (!ctx) throw new Error('useCandidateContext debe ser usado dentro de CandidateProvider')
  return ctx
}