import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Plus, X } from 'lucide-react'
import { FaYoutube, FaTiktok, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { DataContext } from '../context/DataContext'
import '../ideas.css'

function IdeaManager() {
  const { ideas, setIdeas } = useContext(DataContext)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newIdea, setNewIdea] = useState({ title: '', content: '', platform: 'youtube', status: 'brainstorm', date: '' })
  const [draggedId, setDraggedId] = useState(null)

  const columns = [
    { id: 'brainstorm', title: 'Brainstorming 🧠' },
    { id: 'scripting', title: 'Scripting ✍️' },
    { id: 'ready', title: 'Ready to Shoot 🎬' },
    { id: 'completed', title: 'Completed ✅' }
  ]

  const PlatformIcon = ({ platform, size = 16 }) => {
    switch(platform) {
      case 'youtube': return <FaYoutube size={size} color="#ff0000" />
      case 'tiktok': return <FaTiktok size={size} color="#00ffff" />
      case 'instagram': return <FaInstagram size={size} color="#ff00ff" />
      case 'twitter': return <FaXTwitter size={size} color="#ffffff" />
      default: return null
    }
  }

  // Drag and Drop Handlers
  const handleDragStart = (e, id) => {
    setDraggedId(id)
    e.dataTransfer.effectAllowed = 'move'
    // Optional: add a class for styling while dragging
    setTimeout(() => e.target.classList.add('dragging'), 0)
  }

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging')
    setDraggedId(null)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, status) => {
    e.preventDefault()
    if (draggedId !== null) {
      setIdeas(ideas.map(idea => 
        idea.id === draggedId ? { ...idea, status } : idea
      ))
      setDraggedId(null)
    }
  }

  const removeIdea = (id) => {
    setIdeas(ideas.filter(idea => idea.id !== id))
  }

  // Modal Handlers
  const handleSaveIdea = () => {
    if (newIdea.title.trim() === '') return
    setIdeas([...ideas, { ...newIdea, id: Date.now() }])
    setNewIdea({ title: '', content: '', platform: 'youtube', status: 'brainstorm', date: '' })
    setIsModalOpen(false)
  }

  return (
    <div className="ideas-layout">
      {/* Header */}
      <header className="ideas-header">
        <div className="header-left">
          <Link to="/dashboard" className="back-link">
            <ArrowLeft size={20} /> Dashboard
          </Link>
          <h1 className="header-title">Idea Manager</h1>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '8px' }} /> Capture Idea
        </button>
      </header>

      {/* Kanban Board */}
      <div className="kanban-board">
        {columns.map(col => (
          <div 
            key={col.id} 
            className="kanban-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="column-header">
              <h2>{col.title}</h2>
              <span className="idea-count">
                {ideas.filter(i => i.status === col.id).length}
              </span>
            </div>
            
            <div className="column-content">
              {ideas.filter(i => i.status === col.id).map(idea => (
                <div 
                  key={idea.id} 
                  className={`idea-card platform-${idea.platform}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idea.id)}
                  onDragEnd={handleDragEnd}
                >
                  <div className="idea-card-header">
                    <PlatformIcon platform={idea.platform} size={18} />
                    <button className="delete-idea-btn" onClick={() => removeIdea(idea.id)}>
                      <X size={14} />
                    </button>
                  </div>
                  <h3 className="idea-title">{idea.title}</h3>
                  <p className="idea-desc">{idea.content}</p>
                  {idea.date && (
                    <div style={{ marginTop: '0.8rem', fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                      📅 {new Date(idea.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* New Idea Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card">
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>
              <X size={20} />
            </button>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>New Idea</h2>
            
            <div className="form-group">
              <label>Idea Title</label>
              <input 
                type="text" 
                placeholder="e.g. Day in the life vlog..."
                value={newIdea.title}
                onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Hook / Script Snippet</label>
              <textarea 
                rows="4"
                placeholder="Write down the core concept or hook here..."
                value={newIdea.content}
                onChange={(e) => setNewIdea({...newIdea, content: e.target.value})}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Target Platform</label>
              <div className="platform-selector">
                {['youtube', 'tiktok', 'instagram', 'twitter'].map(platform => (
                  <button
                    key={platform}
                    className={`platform-btn ${newIdea.platform === platform ? 'active' : ''}`}
                    onClick={() => setNewIdea({...newIdea, platform})}
                  >
                    <PlatformIcon platform={platform} size={20} />
                    <span style={{ textTransform: 'capitalize', marginLeft: '8px' }}>{platform}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Target Date (Optional)</label>
              <input 
                type="date" 
                value={newIdea.date}
                onChange={(e) => setNewIdea({...newIdea, date: e.target.value})}
              />
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleSaveIdea}>
              Save to Board
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default IdeaManager
