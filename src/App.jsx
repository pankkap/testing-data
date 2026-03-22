import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import AllJobs from "./pages/AllJobs"
import FavoriteJobs from "./pages/FavoriteJobs"
import Navbar from "./pages/Navbar"
import About from "./pages/About"

function App() {
  return (
    <BrowserRouter>
      
      <Navbar />

      <Routes>
        <Route path="/" element={<AllJobs />} />
        <Route path="/favorites" element={<FavoriteJobs />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App


