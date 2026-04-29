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
          <Link to="/onboarding" className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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
          <Link to="/onboarding" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Join Creator
          </Link>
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
