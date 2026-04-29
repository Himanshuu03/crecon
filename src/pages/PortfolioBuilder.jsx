import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Smartphone, Monitor, Plus, Trash2 } from 'lucide-react'
import PortfolioPreview from '../components/PortfolioPreview'
import '../themes.css'

function PortfolioBuilder() {
  const [userData, setUserData] = useState({
    name: 'Alex Creator',
    tagline: 'Digital Artist & Content Creator',
    bio: 'Making cool stuff on the internet. Lover of aesthetics, tech, and design.',
    profileImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    instagram: '@alexcreates',
    twitter: '@alexcreates',
    youtube: 'AlexCreates',
    twitch: 'AlexCreatesLive',
    tiktok: '@alexcreates',
    supportLink: 'https://ko-fi.com/alexcreates',
    customLinks: [
      { id: 1, title: 'My Latest Vlog', url: 'https://youtube.com' },
      { id: 2, title: 'Buy My Presets', url: 'https://gumroad.com' }
    ],
    gallery: [
      { id: 1, url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop' },
      { id: 2, url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&auto=format&fit=crop' },
      { id: 3, url: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400&auto=format&fit=crop' }
    ]
  })

  const [activeTheme, setActiveTheme] = useState('cyberpunk')
  const [previewMode, setPreviewMode] = useState('mobile') // 'mobile' or 'desktop'

  const themes = [
    { id: 'cyberpunk', name: 'Cyberpunk' },
    { id: 'glass', name: 'Glassmorphism' },
    { id: 'y2k', name: 'Y2K Pop' },
    { id: 'brutalism', name: 'Brutalism' },
    { id: 'minimalist', name: 'Clean Minimalist' }
  ]

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value })
  }

  // Custom Links Handlers
  const addCustomLink = () => {
    setUserData({
      ...userData,
      customLinks: [...userData.customLinks, { id: Date.now(), title: '', url: '' }]
    })
  }

  const updateCustomLink = (id, field, value) => {
    setUserData({
      ...userData,
      customLinks: userData.customLinks.map(link => 
        link.id === id ? { ...link, [field]: value } : link
      )
    })
  }

  const removeCustomLink = (id) => {
    setUserData({
      ...userData,
      customLinks: userData.customLinks.filter(link => link.id !== id)
    })
  }

  // Gallery Handlers
  const addGalleryImage = () => {
    setUserData({
      ...userData,
      gallery: [...userData.gallery, { id: Date.now(), url: '' }]
    })
  }

  const updateGalleryImage = (id, value) => {
    setUserData({
      ...userData,
      gallery: userData.gallery.map(img => 
        img.id === id ? { ...img, url: value } : img
      )
    })
  }

  const removeGalleryImage = (id) => {
    setUserData({
      ...userData,
      gallery: userData.gallery.filter(img => img.id !== id)
    })
  }

  return (
    <div className="builder-layout">
      {/* Sidebar Editor */}
      <div className="builder-sidebar">
        <div className="builder-header">
          <Link to="/dashboard" className="back-link">
            <ArrowLeft size={20} /> Dashboard
          </Link>
          <h2>Portfolio Builder</h2>
        </div>

        <div className="builder-form">
          <div className="form-group">
            <label>Select Theme</label>
            <div className="theme-selector">
              {themes.map(theme => (
                <button 
                  key={theme.id}
                  className={`theme-btn ${activeTheme === theme.id ? 'active' : ''}`}
                  onClick={() => setActiveTheme(theme.id)}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          <h3 className="section-subtitle">Basic Info</h3>
          <div className="form-group">
            <label>Display Name</label>
            <input type="text" name="name" value={userData.name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Tagline</label>
            <input type="text" name="tagline" value={userData.tagline} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Profile Image URL</label>
            <input type="text" name="profileImg" value={userData.profileImg} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Short Bio</label>
            <textarea name="bio" value={userData.bio} onChange={handleChange} rows="3"></textarea>
          </div>

          <h3 className="section-subtitle">Custom Links</h3>
          <p className="helper-text">Add links to your latest content, merch, or other platforms.</p>
          {userData.customLinks.map((link, index) => (
            <div key={link.id} className="dynamic-list-item">
              <div className="dynamic-inputs">
                <input 
                  type="text" 
                  placeholder="Link Title (e.g. My New Video)" 
                  value={link.title} 
                  onChange={(e) => updateCustomLink(link.id, 'title', e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="URL (https://...)" 
                  value={link.url} 
                  onChange={(e) => updateCustomLink(link.id, 'url', e.target.value)} 
                />
              </div>
              <button className="btn-icon" onClick={() => removeCustomLink(link.id)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button className="btn-secondary add-btn" onClick={addCustomLink}>
            <Plus size={16} /> Add Link
          </button>

          <h3 className="section-subtitle">Media Gallery</h3>
          <p className="helper-text">Showcase your best work (thumbnails, photos, art).</p>
          {userData.gallery.map((img) => (
            <div key={img.id} className="dynamic-list-item">
              <input 
                type="text" 
                placeholder="Image URL" 
                value={img.url} 
                onChange={(e) => updateGalleryImage(img.id, e.target.value)} 
                style={{ flex: 1 }}
              />
              <button className="btn-icon" onClick={() => removeGalleryImage(img.id)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button className="btn-secondary add-btn" onClick={addGalleryImage}>
            <Plus size={16} /> Add Image
          </button>

          <h3 className="section-subtitle">Social & Support</h3>
          <div className="form-group">
            <label>Support / Tip Link (e.g. Patreon/Ko-fi)</label>
            <input type="text" name="supportLink" value={userData.supportLink} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Instagram Handle</label>
            <input type="text" name="instagram" value={userData.instagram} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Twitter/X Handle</label>
            <input type="text" name="twitter" value={userData.twitter} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>YouTube Channel</label>
            <input type="text" name="youtube" value={userData.youtube} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Twitch Username</label>
            <input type="text" name="twitch" value={userData.twitch} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>TikTok Handle</label>
            <input type="text" name="tiktok" value={userData.tiktok} onChange={handleChange} />
          </div>

          <button className="btn-primary" style={{ width: '100%', marginTop: '2rem', marginBottom: '2rem' }}>
            Publish Portfolio
          </button>
        </div>
      </div>

      {/* Live Preview Area */}
      <div className="builder-preview-area">
        <div className="preview-controls">
          <button 
            className={`device-toggle ${previewMode === 'mobile' ? 'active' : ''}`}
            onClick={() => setPreviewMode('mobile')}
            title="Mobile View"
          >
            <Smartphone size={20} />
          </button>
          <button 
            className={`device-toggle ${previewMode === 'desktop' ? 'active' : ''}`}
            onClick={() => setPreviewMode('desktop')}
            title="Desktop View"
          >
            <Monitor size={20} />
          </button>
        </div>
        
        <div className={`preview-container ${previewMode}`}>
           <PortfolioPreview theme={activeTheme} data={userData} />
        </div>
      </div>
    </div>
  )
}

export default PortfolioBuilder
