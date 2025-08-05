import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Home from './components/Home'
import AddActivity from './components/AddActivity'

function App() {
  const [activities, setActivities] = useState([])

  // Load activities from localStorage on app start
  useEffect(() => {
    const savedActivities = localStorage.getItem('moodRecorderActivities')
    if (savedActivities) {
      setActivities(JSON.parse(savedActivities))
    }
  }, [])

  // Save activities to localStorage whenever activities change
  useEffect(() => {
    localStorage.setItem('moodRecorderActivities', JSON.stringify(activities))
  }, [activities])

  const addActivity = (newActivity) => {
    setActivities(prev => [newActivity, ...prev])
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home activities={activities} />} />
          <Route path="/add" element={<AddActivity onAddActivity={addActivity} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App 