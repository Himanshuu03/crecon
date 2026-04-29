import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import PortfolioBuilder from './pages/PortfolioBuilder'
import IdeaManager from './pages/IdeaManager'
import ContentCalendar from './pages/ContentCalendar'
import CreatorDashboard from './pages/CreatorDashboard'
import Onboarding from './pages/Onboarding'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<CreatorDashboard />} />
        <Route path="/builder" element={<PortfolioBuilder />} />
        <Route path="/ideas" element={<IdeaManager />} />
        <Route path="/calendar" element={<ContentCalendar />} />
      </Routes>
    </Router>
  )
}

export default App
