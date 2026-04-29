import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { DataContext } from '../context/DataContext'
import '../index.css'

function Onboarding() {
  const { setCreatorProfile } = useContext(DataContext)
  const navigate = useNavigate()
  
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    format: '',
    type: [],
    typeOther: '',
    platforms: [],
    level: '',
    support: []
  })

  const handleNext = () => {
    if (step < 5) setStep(step + 1)
    else {
      setCreatorProfile(formData)
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const toggleMultiSelect = (field, value) => {
    setFormData(prev => {
      const array = prev[field]
      if (array.includes(value)) {
        return { ...prev, [field]: array.filter(item => item !== value) }
      } else {
        return { ...prev, [field]: [...array, value] }
      }
    })
  }

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '600px', padding: '3rem', position: 'relative' }}>
        
        {/* Progress Bar */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div 
              key={i} 
              style={{ 
                height: '4px', 
                flex: 1, 
                background: i <= step ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)',
                borderRadius: '2px',
                transition: 'background 0.3s'
              }} 
            />
          ))}
        </div>

        {/* Steps */}
        {step === 1 && (
          <div className="fade-in">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>What format of content do you mostly create?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Short-form content', 'Long-form content', 'Mixed (Short + Long)'].map(option => (
                <button 
                  key={option}
                  className={`theme-btn ${formData.format === option ? 'active' : ''}`}
                  style={{ textAlign: 'left', padding: '1rem', width: '100%', border: formData.format === option ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                  onClick={() => setFormData({...formData, format: option})}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="fade-in">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>What type of content do you create?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Select all that apply.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['Entertainment / Funny', 'Educational', 'Gaming', 'Lifestyle / Vlogs', 'Business / Finance', 'Fitness / Health', 'Music'].map(option => (
                <button 
                  key={option}
                  className={`theme-btn ${formData.type.includes(option) ? 'active' : ''}`}
                  style={{ textAlign: 'left', padding: '1rem', border: formData.type.includes(option) ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                  onClick={() => toggleMultiSelect('type', option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <input 
                type="text" 
                placeholder="Other (please specify)..." 
                style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                value={formData.typeOther}
                onChange={(e) => setFormData({...formData, typeOther: e.target.value})}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="fade-in">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Where do you publish your content?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Select all that apply.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['YouTube', 'Instagram', 'Twitch', 'Twitter (X)', 'LinkedIn'].map(option => (
                <button 
                  key={option}
                  className={`theme-btn ${formData.platforms.includes(option) ? 'active' : ''}`}
                  style={{ textAlign: 'left', padding: '1rem', border: formData.platforms.includes(option) ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                  onClick={() => toggleMultiSelect('platforms', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="fade-in">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>What best describes your current stage?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Beginner (0–1k followers)', 'Growing (1k–50k followers)', 'Established (50k+ followers)'].map(option => (
                <button 
                  key={option}
                  className={`theme-btn ${formData.level === option ? 'active' : ''}`}
                  style={{ textAlign: 'left', padding: '1rem', width: '100%', border: formData.level === option ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                  onClick={() => setFormData({...formData, level: option})}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="fade-in">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>What kind of support are you looking for?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Select all that apply. This helps us match you with the right services.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {['Content planning', 'Video editing', 'Growth strategy', 'Brand collaborations', 'Posting and scheduling', 'Analytics and performance insights'].map(option => (
                <button 
                  key={option}
                  className={`theme-btn ${formData.support.includes(option) ? 'active' : ''}`}
                  style={{ textAlign: 'left', padding: '1rem', border: formData.support.includes(option) ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)' }}
                  onClick={() => toggleMultiSelect('support', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: step > 1 ? 'space-between' : 'flex-end', marginTop: '2.5rem' }}>
          {step > 1 && (
            <button className="btn-secondary" style={{ padding: '0.6rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', width: 'max-content' }} onClick={handleBack}>
              <ArrowLeft size={18} /> Back
            </button>
          )}
          
          <button className="btn-primary" style={{ padding: '0.6rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'max-content' }} onClick={handleNext}>
            {step === 5 ? 'Go to Dashboard' : 'Next'} <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  )
}

export default Onboarding
