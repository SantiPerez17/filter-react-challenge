import { useState } from 'react'
import { apiPost } from '../helpers/api'
import useCandidateContext from './useMyData'
import { validateRepoUrl } from '../helpers/validations'
import type { ApplyPayload, ErrorInfo } from '../types'
import { ENDPOINT_APPLY_TO_JOB } from '../constants'

export default function useApplyToJob() {
  const { data: candidate } = useCandidateContext()
  const [loadingJobId, setLoadingJobId] = useState<string | null>(null)
  const [successJobId, setSuccessJobId] = useState<string | null>(null)
  const [error, setError] = useState<ErrorInfo | null>(null)

  const apply = async (jobId: string, repoUrl: string) => {
    setError(null)

    const validationError = validateRepoUrl(repoUrl)
    if (validationError) {
      setError({ jobId, message: validationError, code: 'VALIDATION' })
      return
    }

    if (!candidate) {
      setError({ jobId, message: 'No candidate data found.', code: 'UNKNOWN' })
      return
    }

    const payload: ApplyPayload = {
      uuid: candidate.uuid,
      jobId,
      candidateId: candidate.candidateId,
      repoUrl,
      applicationId: candidate.applicationId
    }

    setLoadingJobId(jobId)

    try {
      await apiPost<{ ok: boolean }>(ENDPOINT_APPLY_TO_JOB, payload)
      setSuccessJobId(jobId)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error sending application.'
      const code: ErrorInfo['code'] = message.includes('connect') ? 'NETWORK' : 'API'
      const fieldErrors = (err as any)?.fieldErrors
      setError({ jobId, message, code, fieldErrors })
    } finally {
      setLoadingJobId(null)
    }
  }

  return { apply, loadingJobId, successJobId, error }
}