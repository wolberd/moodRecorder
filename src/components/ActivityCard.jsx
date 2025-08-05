import React from 'react'

function ActivityCard({ activity, formatDate }) {
  const getMoodEmoji = (mood) => {
    const moodEmojis = {
      'Very Happy': '😄',
      'Happy': '🙂',
      'Neutral': '😐',
      'Sad': '😔',
      'Very Sad': '😢'
    }
    return moodEmojis[mood] || '😐'
  }

  return (
    <div className="card activity-card">
      <div className="activity-meta">
        <span>{formatDate(activity.timestamp)}</span>
      </div>
      
      <h3 className="activity-title">{activity.title}</h3>
      
      {activity.description && (
        <p className="activity-description">{activity.description}</p>
      )}
      
      <div className="mood-display">
        <div className="mood-item">
          <span className="mood-label">Before:</span>
          <span className="mood-value">
            {getMoodEmoji(activity.moodBefore)} {activity.moodBefore}
          </span>
        </div>
        
        <div className="mood-item">
          <span className="mood-label">After:</span>
          <span className="mood-value">
            {getMoodEmoji(activity.moodAfter)} {activity.moodAfter}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ActivityCard 