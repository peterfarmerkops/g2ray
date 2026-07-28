function Hero() {
  const stats = [
    { value: '+۵۰,۰۰۰', label: 'قطعه موجود' },
    { value: '+۱۰,۰۰۰', label: 'مشتری راضی' },
    { value: '۲۴/۷', label: 'پشتیبانی' },
    { value: '۱۲ ماهه', label: 'گارانتی بازگشت' }
  ]

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '100px'
    }}>
      {/* Animated Background Shapes */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>
      <div style={{
        position: 'absolute',
        top: '40%',
        right: '20%',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.06)',
        borderRadius: '50%',
        animation: 'float 7s ease-in-out infinite'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          {/* Content */}
          <div className="animate-fadeInUp">
            <div style={{
              display: 'inline-block',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1.5rem',
              borderRadius: '2rem',
              marginBottom: '1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              <span style={{ color: 'white', fontWeight: '600', fontSize: '0.9rem' }}>
                🎉 خرید اقساطی بدون بهره تا ۱۲ ماه
              </span>
            </div>
            
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '900',
              color: 'white',
              lineHeight: '1.2',
              marginBottom: '1.5rem',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
            }}>
              قطعات اصلی خودرو
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                با پرداخت آسان
              </span>
            </h1>

            <p style={{
              fontSize: '1.25rem',
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: '2.5rem',
              lineHeight: '1.8',
              maxWidth: '500px'
            }}>
              بزرگترین فروشگاه قطعات خودرو در ایران با امکان خرید اقساطی از طریق سرویس‌های BNPL. 
              ضمانت اصالت کالا و ارسال سریع به سراسر کشور.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-secondary" style={{
                fontSize: '1.1rem',
                padding: '1rem 2.5rem'
              }}>
                مشاهده محصولات
              </button>
              <button className="btn" style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                fontSize: '1.1rem',
                padding: '1rem 2.5rem'
              }}>
                راهنمای خرید اقساطی
              </button>
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="animate-float" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '500px'
            }}>
              {/* Main Card */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '2rem',
                padding: '2rem',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                transform: 'rotate(-3deg)'
              }}>
                <div style={{
                  width: '100%',
                  height: '250px',
                  background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                  borderRadius: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <span style={{ fontSize: '8rem', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }}>🚙</span>
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: '#10b981',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '2rem',
                    fontWeight: '700',
                    fontSize: '0.875rem'
                  }}>
                    ✓ اصل
                  </div>
                </div>
                
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  color: '#1f2937',
                  marginBottom: '0.5rem'
                }}>
                  پکیج کامل ترمز
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '1rem' }}>مناسب برای پژو ۲۰۶ و ۲۰۷</p>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '1rem',
                  borderTop: '2px solid #f3f4f6'
                }}>
                  <div>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>قیمت نقدی</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1e40af' }}>۲,۴۵۰,۰۰۰ تومان</p>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: '600' }}>اقساط ۱۲ ماهه</p>
                    <p style={{ fontSize: '1rem', fontWeight: '700', color: '#10b981' }}>ماهانه ۲۰۴,۰۰۰ تومان</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                color: 'white',
                padding: '1rem 1.5rem',
                borderRadius: '1.5rem',
                boxShadow: '0 10px 30px rgba(245, 158, 11, 0.4)',
                animation: 'float 3s ease-in-out infinite',
                transform: 'rotate(5deg)'
              }}>
                <p style={{ fontWeight: '800', fontSize: '1.25rem' }}>۳۰٪ تخفیف</p>
                <p style={{ fontSize: '0.75rem', opacity: 0.9 }}>فقط امروز!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          marginTop: '5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem'
        }} className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="animate-fadeInUp"
              style={{
                animationDelay: `${index * 0.1}s`,
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1.5rem',
                padding: '1.5rem',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
              }}
            >
              <p style={{
                fontSize: '2rem',
                fontWeight: '900',
                color: 'white',
                marginBottom: '0.5rem'
              }}>
                {stat.value}
              </p>
              <p style={{
                fontSize: '1rem',
                color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: '500'
              }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          h1 {
            font-size: 2.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
