import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { FaYoutube, FaTiktok, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { DataContext } from '../context/DataContext'
import '../calendar.css'

function ContentCalendar() {
  const { ideas, setIdeas } = useContext(DataContext)
  const [currentDate, setCurrentDate] = useState(new Date())
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [newEvent, setNewEvent] = useState({ title: '', platform: 'youtube' })

  // Calendar Logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))

  const handleDayClick = (day) => {
    // Format YYYY-MM-DD
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    setSelectedDate(dateStr)
    setIsModalOpen(true)
  }

  const handleSaveEvent = () => {
    if (newEvent.title.trim() === '') return
    setIdeas([...ideas, { ...newEvent, id: Date.now(), date: selectedDate, content: '', status: 'brainstorm' }])
    setNewEvent({ title: '', platform: 'youtube' })
    setIsModalOpen(false)
  }

  const removeEvent = (id) => {
    setIdeas(ideas.filter(e => e.id !== id))
  }

  const PlatformIcon = ({ platform, size = 16 }) => {
    switch(platform) {
      case 'youtube': return <FaYoutube size={size} color="#ff0000" />
      case 'tiktok': return <FaTiktok size={size} color="#00ffff" />
      case 'instagram': return <FaInstagram size={size} color="#ff00ff" />
      case 'twitter': return <FaXTwitter size={size} color="#ffffff" />
      default: return null
    }
  }

  // Generate calendar cells
  const blanks = Array(firstDayOfMonth).fill(null)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const totalCells = [...blanks, ...days]

  return (
    <div className="calendar-layout">
      {/* Header */}
      <header className="calendar-header">
        <div className="header-left">
          <Link to="/dashboard" className="back-link">
            <ArrowLeft size={20} /> Dashboard
          </Link>
          <h1 className="header-title">Content Calendar</h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="calendar-container">
        
        {/* Month Navigation */}
        <div className="calendar-nav">
          <button className="nav-btn" onClick={prevMonth}><ChevronLeft size={24} /></button>
          <h2 className="current-month">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
          <button className="nav-btn" onClick={nextMonth}><ChevronRight size={24} /></button>
        </div>

        {/* Calendar Grid */}
        <div className="calendar-grid">
          {/* Days of Week */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="weekday-header">{day}</div>
          ))}

          {/* Day Cells */}
          {totalCells.map((day, index) => {
            if (!day) return <div key={`blank-${index}`} className="calendar-cell empty"></div>
            
            const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const dayEvents = ideas.filter(idea => idea.date === dateStr)
            
            const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()

            return (
              <div 
                key={day} 
                className={`calendar-cell ${isToday ? 'today' : ''}`}
                onClick={() => handleDayClick(day)}
              >
                <div className="cell-date">{day}</div>
                <div className="cell-events">
                  {dayEvents.map(event => (
                    <div key={event.id} className={`event-badge platform-${event.platform}`}>
                      <PlatformIcon platform={event.platform} size={12} />
                      <span className="event-title">{event.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Side Panel / Modal for Events */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card">
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>
              <X size={20} />
            </button>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
              Schedule for {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}
            </h2>
            
            {/* Existing Events for this day */}
            <div className="existing-events">
              {ideas.filter(e => e.date === selectedDate).length > 0 ? (
                ideas.filter(e => e.date === selectedDate).map(event => (
                  <div key={event.id} className={`scheduled-item platform-${event.platform}`}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <PlatformIcon platform={event.platform} size={16} />
                      <span>{event.title}</span>
                    </div>
                    <button className="delete-idea-btn" style={{ opacity: 1, position: 'static', background: 'rgba(255,0,0,0.2)', border: 'none', color: '#ff4444', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer' }} onClick={() => removeEvent(event.id)}>
                      <X size={14} />
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>No posts scheduled yet.</p>
              )}
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '1.5rem 0' }} />

            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Add New Drop</h3>
            <div className="form-group">
              <label>Post Title / Hook</label>
              <input 
                type="text" 
                placeholder="e.g. New vlog drop"
                value={newEvent.title}
                onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Target Platform</label>
              <div className="platform-selector">
                {['youtube', 'tiktok', 'instagram', 'twitter'].map(platform => (
                  <button
                    key={platform}
                    className={`platform-btn ${newEvent.platform === platform ? 'active' : ''}`}
                    onClick={() => setNewEvent({...newEvent, platform})}
                  >
                    <PlatformIcon platform={platform} size={20} />
                    <span style={{ textTransform: 'capitalize', marginLeft: '8px' }}>{platform}</span>
                  </button>
                ))}
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleSaveEvent}>
              Schedule
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentCalendar
