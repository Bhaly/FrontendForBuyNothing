import React from 'react'
import Header from './pages/Header'
import MainContent from './pages/MainContent'
import Footer from './pages/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/home" element={<MainContent />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
