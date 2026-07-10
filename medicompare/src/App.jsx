import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import HospitalProfile from './pages/HospitalProfile'

function App() {
  return (
    // BrowserRouter enables routing for the whole app
    <BrowserRouter>
      <Routes>
        {/* Route = "if URL matches this path, show this component" */}
        <Route path="/" element={<Home />} />
        <Route path="/hospital/:id" element={<HospitalProfile />} />
        {/*                    ↑
            :id is a URL parameter — like a variable in the URL
            /hospital/1 → id = "1"
            /hospital/3 → id = "3"
        */}
      </Routes>
    </BrowserRouter>
  )
}

export default App