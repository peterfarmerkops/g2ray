function BNPLSection() {
  const bnplProviders = [
    { name: 'اسنپ‌پی', logo: '🟣', description: 'خرید حالا، پرداخت در ۴ قسط' },
    { name: 'تارا', logo: '🔵', description: 'اقساط تا ۱۲ ماه بدون بهره' },
    { name: 'لندو', logo: '🟢', description: 'اعتبار خرید تا ۵۰ میلیون تومان' },
    { name: 'ازکی وام', logo: '🟠', description: 'وام فوری برای خرید قطعات' }
  ]

  const steps = [
    { number: '۱', title: 'انتخاب محصول', description: 'محصول مورد نظر خود را انتخاب کنید' },
    { number: '۲', title: 'انتخاب سرویس BNPL', description: 'سرویس اعتباری دلخواه خود را انتخاب کنید' },
    { number: '۳', title: 'تکمیل اطلاعات', description: 'اطلاعات هویتی و شغلی خود را وارد کنید' },
    { number: '۴', title: 'پرداخت اولیه', description: 'پیش‌پرداخت را انجام دهید' },
    { number: '۵', title: 'دریافت کالا', description: 'کالا را درب منزل تحویل بگیرید' }
  ]

  return (
    <section id="bnpl" style={{
      padding: '6rem 0',
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        opacity: 0.3
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="section-title" style={{
          color: 'white',
          background: 'none',
          WebkitTextFillColor: 'white'
        }}>
          خرید اقساطی با سرویس‌های BNPL
        </h2>
        <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
          بدون نیاز به چک و ضامن، قطعات خودرو را قسطی بخرید
        </p>

        {/* BNPL Providers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
          marginBottom: '4rem'
        }} className="providers-grid">
          {bnplProviders.map((provider, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1.5rem',
                padding: '2rem',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)'
              }}
            >
              <div style={{
                fontSize: '3.5rem',
                marginBottom: '1rem'
              }}>
                {provider.logo}
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '800',
                color: '#1f2937',
                marginBottom: '0.5rem'
              }}>
                {provider.name}
              </h3>
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                {provider.description}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '2rem',
          padding: '3rem',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '800',
            color: 'white',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            چگونه خرید اقساطی کنیم؟
          </h3>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap'
          }} className="steps-container">
            {steps.map((step, index) => (
              <div
                key={index}
                style={{
                  flex: '1',
                  minWidth: '150px',
                  textAlign: 'center',
                  position: 'relative'
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  boxShadow: '0 8px 20px rgba(245, 158, 11, 0.4)',
                  fontSize: '1.5rem',
                  fontWeight: '900',
                  color: 'white'
                }}>
                  {step.number}
                </div>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>
                  {step.title}
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: '1.6'
                }}>
                  {step.description}
                </p>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    top: '30px',
                    left: '-20px',
                    fontSize: '1.5rem',
                    color: 'rgba(255, 255, 255, 0.5)',
                    display: 'none'
                  }} className="step-arrow">
                    ←
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn btn-secondary" style={{
            fontSize: '1.25rem',
            padding: '1.25rem 3rem'
          }}>
            شروع خرید اقساطی
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .providers-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .providers-grid {
            grid-template-columns: 1fr !important;
          }
          .steps-container {
            flex-direction: column !important;
          }
          .step-arrow {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}

export default BNPLSection
