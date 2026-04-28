import React from 'react'
import { FaInstagram, FaXTwitter, FaYoutube, FaTwitch, FaTiktok } from 'react-icons/fa6'

function PortfolioPreview({ theme, data }) {
  return (
    <div className={`portfolio-preview theme-${theme}`}>
      <div className="portfolio-content">
        <div className="profile-image-container">
          {data.profileImg ? (
            <img src={data.profileImg} alt="Profile" className="profile-image" />
          ) : (
            <div className="profile-placeholder"></div>
          )}
        </div>
        
        <h1 className="portfolio-name">{data.name || 'Your Name'}</h1>
        <h2 className="portfolio-tagline">{data.tagline || 'Your Tagline'}</h2>
        
        <p className="portfolio-bio">{data.bio}</p>

        {/* Social Links */}
        <div className="portfolio-socials">
          {data.instagram && (
            <a href={`https://instagram.com/${data.instagram.replace('@','')}`} className="social-icon-link" target="_blank" rel="noreferrer" title="Instagram">
              <FaInstagram size={22} />
            </a>
          )}
          {data.tiktok && (
            <a href={`https://tiktok.com/${data.tiktok.startsWith('@') ? data.tiktok : '@'+data.tiktok}`} className="social-icon-link" target="_blank" rel="noreferrer" title="TikTok">
              <FaTiktok size={22} />
            </a>
          )}
          {data.twitter && (
            <a href={`https://twitter.com/${data.twitter.replace('@','')}`} className="social-icon-link" target="_blank" rel="noreferrer" title="Twitter/X">
              <FaXTwitter size={22} />
            </a>
          )}
          {data.youtube && (
            <a href={`https://youtube.com/${data.youtube}`} className="social-icon-link" target="_blank" rel="noreferrer" title="YouTube">
              <FaYoutube size={22} />
            </a>
          )}
          {data.twitch && (
            <a href={`https://twitch.tv/${data.twitch}`} className="social-icon-link" target="_blank" rel="noreferrer" title="Twitch">
              <FaTwitch size={22} />
            </a>
          )}
        </div>
        
        {/* Support Link */}
        {data.supportLink && (
          <a href={data.supportLink} className="support-link" target="_blank" rel="noreferrer">
            ☕ Support Me
          </a>
        )}

        {/* Custom Links Tree */}
        {data.customLinks && data.customLinks.length > 0 && (
          <div className="custom-links-container">
            {data.customLinks.map(link => (
              link.title && (
                <a key={link.id} href={link.url} className="custom-btn-link" target="_blank" rel="noreferrer">
                  {link.title}
                </a>
              )
            ))}
          </div>
        )}

        {/* Media Gallery */}
        {data.gallery && data.gallery.length > 0 && (
          <div className="portfolio-gallery">
            {data.gallery.map(img => (
              img.url && <img key={img.id} src={img.url} alt="Gallery item" className="gallery-image" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PortfolioPreview
