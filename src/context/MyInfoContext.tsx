import { useEffect, useState, type ReactNode } from 'react'
import { apiGet } from '../helpers/api'
import { CandidateContext } from './CandidateContext'
import type { Candidate } from '../types'
import { ENDPOINT_INFO_CANDIDATE } from '../constants'
import { GET_EMAIL } from '../helpers/config'

export function CandidateProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Candidate | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const email = await GET_EMAIL()

        try {
          const candidate = await apiGet<Candidate>(`${ENDPOINT_INFO_CANDIDATE}${email}`)
          setData(candidate)
        } catch (err: unknown) {
          setError(err instanceof Error ? err.message : 'Error fetching candidate data.')
        }
      } catch (err: unknown) {
  setError(err instanceof Error ? err.message : 'Unexpected error loading configuration.')
} finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [])

  return (
    <CandidateContext.Provider value={{ data, loading, error }}>
      {children}
    </CandidateContext.Provider>
  )
}