import './App.css'
import Layout from './components/Layout'
import { CandidateProvider } from './context/MyInfoContext'

function App() {

  return (
    <> 
    <CandidateProvider>
      <Layout />
    </CandidateProvider>
    </>
  )
}

export default App
