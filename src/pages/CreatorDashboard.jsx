import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Palette, Sparkles, Calendar as CalendarIcon, TrendingUp, CheckSquare, MessageSquare, LayoutGrid, User } from 'lucide-react'
import { DataContext } from '../context/DataContext'
import '../dashboard.css'

function CreatorDashboard() {
  const { ideas, creatorProfile } = useContext(DataContext)
  
  const upcomingDrops = ideas.filter(idea => idea.date && idea.status !== 'completed').length
  const totalIdeas = ideas.length

  const creatorLevel = creatorProfile?.level || 'Creator'

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="gradient-text">Cre</span>ator <span className="gradient-text">Con</span>nect.
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/ideas" className="sidebar-link active">
            <Sparkles size={20} color="var(--accent-cyan)" /> Idea Manager
          </Link>
          <Link to="/dashboard" className="sidebar-link">
            <MessageSquare size={20} color="#FFB800" /> Message
          </Link>
          <Link to="/calendar" className="sidebar-link">
            <CalendarIcon size={20} color="var(--accent-purple)" /> Calendar
          </Link>
          <Link to="/builder" className="sidebar-link">
            <Palette size={20} color="var(--accent-neon)" /> Portfolio
          </Link>
          <div style={{ flexGrow: 1 }}></div>
          <Link to="/profile" className="sidebar-link sidebar-profile">
            <User size={20} /> Profile
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-main">
        
        {/* Page Header */}
        <header className="dashboard-header">
          <div className="header-title-wrapper">
            <h1 className="page-header-title">Creator HQ</h1>
            <p className="page-header-subtitle">Welcome back, {creatorLevel}</p>
          </div>
          <div className="header-profile-avatar"></div>
        </header>

        <div className="dashboard-content">
          
          {/* Top Carousel Area */}
          <div className="dashboard-carousel">
            <div className="carousel-slide glass-card">
              <div className="carousel-content">
                <h2>Ready to elevate your {creatorProfile?.platforms?.join(', ') || 'content'}?</h2>
                <p>Your dedicated creator manager will be assigned shortly. In the meantime, explore your self-serve tools below to get your workflow organized.</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <div className="stat-pill">Total Ideas: {totalIdeas}</div>
                  <div className="stat-pill">Upcoming Drops: {upcomingDrops}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default CreatorDashboard
