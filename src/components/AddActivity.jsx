import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'

function AddActivity({ onAddActivity }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    moodBefore: '',
    moodAfter: ''
  })

  const moodOptions = [
    { value: 'Very Happy', emoji: '😄' },
    { value: 'Happy', emoji: '🙂' },
    { value: 'Neutral', emoji: '😐' },
    { value: 'Sad', emoji: '😔' },
    { value: 'Very Sad', emoji: '😢' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleMoodSelect = (mood, type) => {
    setFormData(prev => ({
      ...prev,
      [type]: mood
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.moodBefore || !formData.moodAfter) {
      alert('Please fill in all required fields')
      return
    }

    const newActivity = {
      id: Date.now().toString(),
      ...formData,
      timestamp: new Date().toISOString()
    }

    onAddActivity(newActivity)
    navigate('/')
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Add New Activity</h1>
        <p>Record your activity and track your mood changes</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Activity Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="What did you do?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your activity in detail..."
            />
          </div>

          <div className="form-group">
            <label>How did you feel BEFORE the activity? *</label>
            <div className="mood-selector">
              {moodOptions.map(mood => (
                <div
                  key={`before-${mood.value}`}
                  className={`mood-option ${formData.moodBefore === mood.value ? 'selected' : ''}`}
                  onClick={() => handleMoodSelect(mood.value, 'moodBefore')}
                >
                  <span style={{ fontSize: '1.2em', marginRight: '8px' }}>{mood.emoji}</span>
                  {mood.value}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>How did you feel AFTER the activity? *</label>
            <div className="mood-selector">
              {moodOptions.map(mood => (
                <div
                  key={`after-${mood.value}`}
                  className={`mood-option ${formData.moodAfter === mood.value ? 'selected' : ''}`}
                  onClick={() => handleMoodSelect(mood.value, 'moodAfter')}
                >
                  <span style={{ fontSize: '1.2em', marginRight: '8px' }}>{mood.emoji}</span>
                  {mood.value}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              <ArrowLeft size={16} />
              Cancel
            </button>
            
            <button type="submit" className="btn">
              <Save size={16} />
              Save Activity
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddActivity 