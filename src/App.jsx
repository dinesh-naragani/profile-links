import React from 'react'
import Squares from './components/Squares'
import Profile from './components/Profile'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Squares Background */}
      <div className="squares-container">
        <Squares 
          speed={0.3} 
          squareSize={50}
          direction='diagonal'
          borderColor='rgba(255, 255, 255, 0.1)'
          hoverFillColor='rgba(255, 255, 255, 0.05)'
        />
      </div>
      
      {/* Content */}
      <div className="content">
        <Profile />
      </div>
    </div>
  )
}

export default App
