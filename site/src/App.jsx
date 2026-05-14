import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav'
import Colors from './pages/Colors'
import Typography from './pages/Typography'
import UnstatedRules from './pages/UnstatedRules'
import ComingSoon from './pages/ComingSoon'
import './styles/tokens.css'
import './styles/global.css'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/colors" replace />} />
          <Route path="/colors" element={<Colors />} />
          <Route path="/typography" element={<Typography />} />
          <Route path="/voice"          element={<ComingSoon title="Voice"      skill="voice/personality-skill.md" />} />
          <Route path="/components"     element={<ComingSoon title="Components" skill="components/*-skill.md" />} />
          <Route path="/unstated-rules" element={<UnstatedRules />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
