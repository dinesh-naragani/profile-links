import React, { useState } from 'react'
import './Profile.css'

const Profile = () => {
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  const socialLinks = [
    {
      href: "mailto:dineshnaragani@gmail.com",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      ),
      title: "Email"
    },
    {
      href: "https://www.instagram.com/dn_gfx",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      title: "Instagram"
    },
    {
      href: "https://linkedin.com/in/dinesh-naragani",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      title: "LinkedIn"
    },
    {
      href: "https://github.com/dinesh-naragani",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      title: "GitHub"
    },
    {
      href: "https://in.pinterest.com/dn_gfx/",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.09 3.17 9.44 7.64 11.18-.1-.95-.18-2.4.04-3.44.2-.93 1.3-5.6 1.3-5.6s-.33-.66-.33-1.64c0-1.54.9-2.7 2.02-2.7.95 0 1.41.71 1.41 1.56 0 .95-.6 2.38-.91 3.7-.26 1.1.55 2 1.63 2 1.96 0 3.46-2.07 3.46-5.05 0-2.64-1.9-4.49-4.62-4.49-3.15 0-5 2.36-5 4.8 0 .95.36 1.96.81 2.51.09.11.1.21.08.32-.09.35-.27 1.1-.31 1.25-.05.2-.16.24-.37.15-1.38-.64-2.24-2.65-2.24-4.27 0-3.48 2.53-6.68 7.3-6.68 3.83 0 6.8 2.73 6.8 6.38 0 3.8-2.4 6.86-5.73 6.86-1.12 0-2.18-.58-2.54-1.27l-.69 2.62c-.25.96-.92 2.15-1.37 2.88 1.03.32 2.11.49 3.25.49 6.63 0 12-5.37 12-12S18.63 0 12 0z"/>
        </svg>
      ),
      title: "Pinterest"
    }
  ]

  const portfolioCards = [
    {
      href: "https://fx.dineshn.dev",
      title: "Design & Photography Portfolio"
    },
    // {
    //   href: "https://fx.dineshn.dev",
    //   title: "Photography Portfolio"
    // },
    {
      href: "/resume_nD.pdf",
      title: "Resume"
    },
    {
      href: "https://codolio.com/profile/d_nex",
      title: "Competitive Programming Stats"
    },
    {
      href: "https://sd.dineshn.dev",
      title: "Share'D"
    }
  ]

  return (
    <div className="container">
      {/* Profile Section */}
      <div className="profile-section">
        <div className="profile-image">
          {!imageError ? (
            <img 
              src="/profile-320.png"
              srcSet="/profile-320.png 320w, /profile-640.png 640w, /logo.png 815w"
              sizes="160px"
              alt="Dinesh Naragani" 
              onError={handleImageError}
              loading="lazy"
            />
          ) : (
            <div className="profile-placeholder">
              <span>DN</span>
            </div>
          )}
        </div>
        <h1 className="name">Dinesh Naragani</h1>
        
        {/* Social Links */}
        <div className="social-links">
          {socialLinks.map((link, index) => (
            <a 
              key={index}
              href={link.href} 
              className="social-link" 
              title={link.title}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Portfolio Sections */}
      <div className="portfolio-sections">
        {portfolioCards.map((card, index) => (
          <a 
            key={index}
            href={card.href} 
            target="_blank" 
            className="portfolio-card"
            rel="noopener noreferrer"
          >
            <span className="card-title">{card.title}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export default Profile
