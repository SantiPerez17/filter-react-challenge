import '../styles/about.css'

export default function About() {
  return (
    <div className="about">
      <h1 className="about-title">About this project</h1>

      <section className="about-section">
        <h2>What is this?</h2>
        <p>
          BotFilter Jobs is an application to browse open positions, view candidate data and submit an application with a GitHub repository URL.
        </p>
      </section>

      <section className="about-section">
        <h2>How is it built?</h2>
        <p>
          The project uses <strong>React + Vite</strong> with TypeScript, simple client-side routing and <strong>plain CSS</strong> for styles. State is handled with React hooks and Context API.
        </p>
        <p>
          API calls are centralized in a single helper that handles errors and returns descriptive messages. Candidate data is loaded once when the app starts and shared across components to avoid repeated requests.
        </p>
      </section>

      <section className="about-section">
        <h2>Project structure</h2>
        <pre className="about-pre">{`
src/
  components/   → Layout, MainPage, MyInfo, JobsList, JobCard, About
  context/      → CandidateContext, CandidateProvider
  hooks/        → useMyData, useJobsList, useApplyToJob
  helpers/      → api.ts, validations.ts
  constants.ts  → API endpoints
  styles/       → CSS per component
  types.ts      → shared TypeScript types
public/
  config.json   → candidate email
`.trim()}</pre>
      </section>
    </div>
  )
}