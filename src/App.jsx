import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import PortfolioBuilder from './pages/PortfolioBuilder'
import IdeaManager from './pages/IdeaManager'
import ContentCalendar from './pages/ContentCalendar'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/builder" element={<PortfolioBuilder />} />
        <Route path="/ideas" element={<IdeaManager />} />
        <Route path="/calendar" element={<ContentCalendar />} />
      </Routes>
    </Router>
  )
}

export default App
