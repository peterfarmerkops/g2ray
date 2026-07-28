function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    products: [
      { name: 'محصولات جدید', href: '#' },
      { name: 'پرفروش‌ترین‌ها', href: '#' },
      { name: 'تخفیف‌های ویژه', href: '#' },
      { name: 'همه محصولات', href: '#' }
    ],
    services: [
      { name: 'خرید اقساطی', href: '#bnpl' },
      { name: 'راهنمای خرید', href: '#' },
      { name: 'پیگیری سفارش', href: '#' },
      { name: 'گارانتی و بازگشت', href: '#' }
    ],
    about: [
      { name: 'درباره ما', href: '#' },
      { name: 'تماس با ما', href: '#contact' },
      { name: 'وبلاگ', href: '#' },
      { name: 'فرصت‌های شغلی', href: '#' }
    ],
    support: [
      { name: 'سوالات متداول', href: '#' },
      { name: 'پشتیبانی آنلاین', href: '#' },
      { name: 'قوانین و مقررات', href: '#' },
      { name: 'حریم خصوصی', href: '#' }
    ]
  }

  const socialLinks = [
    { name: 'اینستاگرام', icon: '📷', href: '#' },
    { name: 'تلگرام', icon: '✈️', href: '#' },
    { name: 'واتساپ', icon: '💬', href: '#' },
    { name: 'توییتر', icon: '🐦', href: '#' }
  ]

  return (
    <footer id="contact" style={{
      background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
      color: 'white',
      paddingTop: '4rem'
    }}>
      <div className="container">
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1.5fr',
          gap: '3rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }} className="footer-grid">
          
          {/* Brand Info */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem'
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
                <span style={{ fontSize: '1.75rem' }}>🚗</span>
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  color: 'white'
                }}>
                  اتو پارت
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                  قطعات اصلی، خرید آسان
                </p>
              </div>
            </div>

            <p style={{
              color: '#9ca3af',
              lineHeight: '1.8',
              marginBottom: '1.5rem',
              fontSize: '0.95rem'
            }}>
              بزرگترین فروشگاه تخصصی قطعات خودرو در ایران با امکان خرید اقساطی از طریق سرویس‌های BNPL. 
              ضمانت اصالت کالا و ارسال سریع به سراسر کشور.
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  style={{
                    width: '40px',
                    height: '40px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '800',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              محصولات
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.products.map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <a
                    href={link.href}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af'
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '800',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              خدمات
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.services.map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <a
                    href={link.href}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af'
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '800',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              درباره ما
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.about.map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <a
                    href={link.href}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#3b82f6'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#9ca3af'
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontSize: '1.125rem',
              fontWeight: '800',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              تماس با ما
            </h4>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                📍 تهران، خیابان جمهوری، پاساژ رضا
              </p>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                📞 ۰۲۱-۸۸۸۸۸۸۸۸
              </p>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                📱 ۰۹۱۲-۳۴۵۶۷۸۹
              </p>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>
                ✉️ info@autopart.ir
              </p>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              marginTop: '1.5rem'
            }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                color: '#9ca3af'
              }}>
                ✓ اینماد
              </div>
              <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                color: '#9ca3af'
              }}>
                ✓ ساماندهی
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '2rem',
          paddingBottom: '2rem',
          textAlign: 'center'
        }}>
          <p style={{
            color: '#6b7280',
            fontSize: '0.875rem',
            marginBottom: '0.5rem'
          }}>
            © {currentYear} اتو پارت. تمامی حقوق محفوظ است.
          </p>
          <p style={{
            color: '#4b5563',
            fontSize: '0.75rem'
          }}>
            طراحی و توسعه با ❤️ برای مشتریان ایرانی
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer
