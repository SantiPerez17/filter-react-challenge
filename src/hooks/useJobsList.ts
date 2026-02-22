import { useState, useEffect, useCallback } from 'react'
import { apiGet } from '../helpers/api'
import type { Job } from '../types'
import { ENDPOINT_GET_JOBS } from '../constants'

export default function useJobsList() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchJobs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiGet<Job[]>(ENDPOINT_GET_JOBS)
      setJobs(data)
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message)
      else setError('Error inesperado al obtener posiciones')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchJobs()
  }, [fetchJobs])

  return { jobs, loading, error, refetch: fetchJobs }
}
