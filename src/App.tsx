import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DiagnosisPage from './pages/DiagnosisPage'
import DashboardPage from './pages/DashboardPage'
import ResultPage from './pages/ResultPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/diagnosis" element={<DiagnosisPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  )
}

export default App
