import { useState, useEffect } from 'react'

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'خانه', href: '#' },
    { name: 'محصولات', href: '#products' },
    { name: 'دسته‌بندی‌ها', href: '#categories' },
    { name: 'خرید اقساطی', href: '#bnpl' },
    { name: 'تماس با ما', href: '#contact' }
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      style={{
        background: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div className="container">
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.5rem 0'
        }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(30, 64, 175, 0.4)'
            }}>
              <span style={{ fontSize: '1.75rem', color: 'white' }}>🚗</span>
            </div>
            <div>
              <h1 style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                اتو پارت
              </h1>
              <p style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500' }}>
                قطعات اصلی، خرید آسان
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul style={{
            display: 'flex',
            gap: '2rem',
            listStyle: 'none',
            margin: 0,
            padding: 0
          }} className="desktop-nav">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  style={{
                    textDecoration: 'none',
                    color: isScrolled ? '#1f2937' : '#1e40af',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#3b82f6'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = isScrolled ? '#1f2937' : '#1e40af'
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button className="btn btn-primary" style={{
              padding: '0.625rem 1.5rem',
              fontSize: '0.9rem'
            }}>
              ورود / ثبت‌نام
            </button>
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: isScrolled ? '#1f2937' : '#1e40af'
              }}
            >
              ☰
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'white',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          padding: '1.5rem',
          animation: 'fadeInUp 0.3s ease-out'
        }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {navLinks.map((link) => (
              <li key={link.name} style={{ marginBottom: '1rem' }}>
                <a 
                  href={link.href}
                  style={{
                    textDecoration: 'none',
                    color: '#1f2937',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    display: 'block',
                    padding: '0.75rem 0'
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  )
}

export default Header
