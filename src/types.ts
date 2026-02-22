export interface Job {
  id: string
  title: string
}

export interface JobCardProps {
  job: Job
  repoUrl: string
  onRepoChange: (value: string) => void
  onApply: () => void
  isLoading: boolean
  isSuccess: boolean
  hasError?: boolean
  disabled?: boolean
}

export type ApplyError = { jobId: string; message: string } | null

export interface Candidate {
  uuid: string
  candidateId: string
  applicationId: string
  firstName: string
  lastName: string
  email: string
}

export interface CandidateContextType {
  data: Candidate | null
  loading: boolean
  error: string | null
}

export interface ApplyPayload {
  uuid: string
  jobId: string
  candidateId: string
  repoUrl: string
  applicationId: string
}

export type ErrorInfo = {
  jobId: string
  message: string
  code?: 'VALIDATION' | 'NETWORK' | 'API' | 'UNKNOWN',
  fieldErrors?: Record<string, string[]>
}