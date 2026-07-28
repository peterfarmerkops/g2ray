function Testimonials() {
  const testimonials = [
    {
      name: 'محمد رضایی',
      location: 'تهران',
      avatar: '👨‍💼',
      rating: 5,
      text: 'با خرید اقساطی از اتو پارت، تونستم بدون فشار مالی قطعات مورد نیاز ماشینم رو بخرم. کیفیت محصولات عالی بود و ارسال هم خیلی سریع انجام شد.',
      car: 'پژو ۲۰۶'
    },
    {
      name: 'علی محمدی',
      location: 'اصفهان',
      avatar: '👨‍🔧',
      rating: 5,
      text: 'به عنوان مکانیک، همیشه از اتو پارت خرید می‌کنم. قیمت‌ها منصفانه و قطعات کاملاً اصل هستند. سرویس BNPL هم واقعاً کاربردی هست.',
      car: 'تعمیرگاه مرکزی'
    },
    {
      name: 'حسین کریمی',
      location: 'مشهد',
      avatar: '👨‍💻',
      rating: 5,
      text: 'تجربه خرید فوق‌العاده‌ای بود. از مشاوره قبل از خرید تا تحویل کالا، همه چیز حرفه‌ای انجام شد. حتماً به دوستانم پیشنهاد می‌دم.',
      car: 'دنا پلاس'
    }
  ]

  return (
    <section style={{
      padding: '6rem 0',
      background: '#f9fafb'
    }}>
      <div className="container">
        <h2 className="section-title">نظرات مشتریان</h2>
        <p className="section-subtitle">
          ببینید مشتریان ما چه تجربه‌ای از خرید داشته‌اند
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem'
        }} className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card"
              style={{
                transition: 'all 0.4s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(30, 64, 175, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = ''
              }}
            >
              {/* Rating Stars */}
              <div style={{
                display: 'flex',
                gap: '0.25rem',
                marginBottom: '1rem',
                fontSize: '1.25rem'
              }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              {/* Comment */}
              <p style={{
                color: '#4b5563',
                lineHeight: '1.8',
                marginBottom: '1.5rem',
                fontSize: '0.95rem',
                minHeight: '100px'
              }}>
                "{testimonial.text}"
              </p>

              {/* User Info */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                paddingTop: '1rem',
                borderTop: '2px solid #f3f4f6'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 style={{
                    fontWeight: '800',
                    color: '#1f2937',
                    marginBottom: '0.25rem'
                  }}>
                    {testimonial.name}
                  </h4>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    {testimonial.location} • {testimonial.car}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Testimonials
