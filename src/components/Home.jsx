import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import ActivityCard from './ActivityCard'

function Home({ activities }) {
  const navigate = useNavigate()

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Mood Recorder</h1>
        <p>Track your activities and how they affect your mood</p>
      </div>

      {activities.length === 0 ? (
        <div className="empty-state">
          <h3>No activities recorded yet</h3>
          <p>Start by adding your first activity to track your mood changes</p>
        </div>
      ) : (
        <div>
          {activities.map((activity, index) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              formatDate={formatDate}
            />
          ))}
        </div>
      )}

      <button
        className="floating-btn"
        onClick={() => navigate('/add')}
        title="Add new activity"
      >
        <Plus size={24} />
      </button>
    </div>
  )
}

export default Home 