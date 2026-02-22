import { useCallback, useEffect, useRef, useState } from 'react'
import useApplyToJob from '../hooks/useApplyToJob'
import useJobsList from '../hooks/useJobsList'
import useCandidateContext from '../hooks/useMyData'
import '../styles/jobslist.css'
import JobCard from './JobCard'


export default function JobsList() {
  const [repoUrl, setRepoUrl] = useState<Record<string, string>>({})
  const [search, setSearch] = useState('')
  const { apply, loadingJobId, successJobId, error: applyError } = useApplyToJob()
  const { jobs, loading, error, refetch } = useJobsList()
  const { error: candidateError } = useCandidateContext()
  const [isCooldown, setIsCooldown] = useState(false)
  const cooldownRef = useRef<number | null>(null)
  useEffect(() => {
    return () => {
      if (cooldownRef.current) window.clearTimeout(cooldownRef.current)
    }
  }, [])


  const handleRefetchClick = useCallback(async () => {
    if (isCooldown) return
    setIsCooldown(true)
    try {
      await refetch()
    } finally {
      cooldownRef.current = window.setTimeout(() => setIsCooldown(false), 3000)
    }
  }, [isCooldown, refetch])

  const handleRepoChange = (jobId: string, value: string) => {
    setRepoUrl(prev => ({ ...prev, [jobId]: value }))
  }

  const handleApply = (jobId: string) => {
    const url = repoUrl[jobId] ?? ''
    apply(jobId, url)
  }

  const changeSearch = (value: string) => {
    setSearch(value)
  }

  if (candidateError) {
    return <div className="jobslist jobslist--error">An error occurred while loading candidate data: {candidateError}</div>
  }
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="jobslist">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <h2 className="jobslist-title">Open Positions</h2>
        <input
        className="jobslist-search"
          type="text"
          placeholder="Search positions..."
          value={search}
          onChange={e => changeSearch(e.target.value)}
        />
        <button
          className="jobslist-refresh"
          onClick={handleRefetchClick}
          disabled={isCooldown || loading}
          aria-busy={isCooldown}
          aria-label="Refresh job list"
        >
          {isCooldown ? 'Updating...' : 'Refresh'}
        </button>
      </div>
      {applyError && (
        <div className="jobslist-error">
          <p>{applyError.message}</p>
          {applyError.fieldErrors
            && (
              <ul className="jobslist-field-errors">
                {Object.entries(applyError.fieldErrors).map(([field, messages]) => (
                  <li key={field}><strong>{field}:</strong> {messages.join(', ')}</li>
                ))}
              </ul>
            )
          }
        </div>
      )}
      {loading ? <div className="jobslist jobslist--loading">Loading positions...</div> : null}
      {error ? <div className="jobslist jobslist--error">{error}</div> : null}
      {!jobs.length && !loading && !error ? <div className="jobslist jobslist--empty">No positions available.</div> : null}
      {!loading && !error && jobs.length > 0 && !filteredJobs.length && (
        <div className="jobslist jobslist--empty">No results for "{search}"</div>
      )}
      {!loading && !error && filteredJobs.length > 0 && <div className="jobslist-grid">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            repoUrl={repoUrl[job.id] ?? ''}
            onRepoChange={(value: string) => handleRepoChange(job.id, value)}
            onApply={() => handleApply(job.id)}
            isLoading={loadingJobId === job.id}
            isSuccess={successJobId === job.id}
            hasError={applyError?.jobId === job.id}
            disabled={loadingJobId !== null && loadingJobId !== job.id}
          />
        ))}
      </div>}
    </div>
  )
}