import '../styles/jobcard.css'
import type { JobCardProps } from '../types'

export default function JobCard({ job, repoUrl, onRepoChange, onApply, isLoading, isSuccess, hasError, disabled }: JobCardProps) {
  return (
    <div className={`jobcard ${hasError ? 'jobcard--error' : ''}`}>
      <h3 className="jobcard-title">{job.title}</h3>
      <input
        className={`jobcard-input ${hasError ? 'jobcard-input--error' : ''}`}
        type="text"
        placeholder="Enter your GitHub repository URL"
        value={repoUrl}
        onChange={e => onRepoChange(e.target.value)}
        disabled={isLoading || isSuccess || disabled}
      />
      {isSuccess ? (
        <div className="jobcard-success">✓ Application sent</div>
      ) : (
        <button
          className="jobcard-btn"
          onClick={onApply}
          disabled={isLoading || !repoUrl.trim() || disabled}
        >
          {isLoading ? 'Sending...' : 'Submit'}
        </button>
      )}
    </div>
  )
}