import React from 'react'
import { Palette, Sparkles, Calendar, TrendingUp, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <>
      <div className="container">
        {/* Navbar */}
        <nav className="navbar">
          <div className="logo" style={{ color: 'var(--text-primary)' }}>
            <span className="gradient-text">Cre</span>ator <span className="gradient-text">Con</span>nect.
          </div>
          <Link to="/builder" className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Get Started <ArrowRight size={18} />
          </Link>
        </nav>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-bg-glow"></div>
          <h1 className="hero-title">
            Everything a Creator Needs.<br />
            <span className="gradient-text">In One Place.</span>
          </h1>
          <p className="hero-subtitle">
            Ditch the endless tabs. Crecon is the ultimate workspace to build your portfolio, manage ideas, schedule drops, and ride the latest trends.
          </p>
          <Link to="/builder" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Build Your Portfolio
          </Link>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2 className="section-title">Level Up Your Workflow</h2>
          
          <div className="features-grid">
            {/* Feature 1 */}
            <Link to="/builder" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card" style={{ cursor: 'pointer', height: '100%' }}>
                <div className="feature-icon">
                  <Palette size={24} color="var(--accent-neon)" />
                </div>
                <h3 className="feature-title">Portfolio Builder</h3>
                <p className="feature-desc">
                  Create sick, customizable portfolios that match your aesthetic. No coding required, just pure vibes.
                </p>
              </div>
            </Link>

            {/* Feature 2 */}
            <Link to="/ideas" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card" style={{ cursor: 'pointer', height: '100%' }}>
                <div className="feature-icon">
                  <Sparkles size={24} color="var(--accent-cyan)" />
                </div>
                <h3 className="feature-title">Idea Manager</h3>
                <p className="feature-desc">
                  Capture that 3 AM spark. Organize your scripts, concepts, and hooks before you lose them.
                </p>
              </div>
            </Link>

            {/* Feature 3 */}
            <Link to="/calendar" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card" style={{ cursor: 'pointer', height: '100%' }}>
                <div className="feature-icon">
                  <Calendar size={24} color="var(--accent-purple)" />
                </div>
                <h3 className="feature-title">Content Calendar</h3>
                <p className="feature-desc">
                  Plan your drops across all platforms. Stay consistent and never miss an algorithm boost.
                </p>
              </div>
            </Link>

            {/* Feature 4 */}
            <div className="glass-card">
              <div className="feature-icon">
                <TrendingUp size={24} color="#ffaa00" />
              </div>
              <h3 className="feature-title">Trends & Memes</h3>
              <p className="feature-desc">
                Stay plugged in. Real-time updates on viral sounds, formats, and memes so you can ride the wave.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Crecon. All rights reserved. Built for creators.</p>
        </div>
      </footer>
    </>
  )
}

export default Landing
