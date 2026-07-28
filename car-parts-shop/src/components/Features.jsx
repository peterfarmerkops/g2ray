function Features() {
  const features = [
    {
      icon: '🚚',
      title: 'ارسال سریع',
      description: 'ارسال به سراسر ایران در کمتر از ۴۸ ساعت'
    },
    {
      icon: '💳',
      title: 'خرید اقساطی',
      description: 'امکان پرداخت تا ۱۲ ماه بدون بهره با سرویس‌های BNPL'
    },
    {
      icon: '✓',
      title: 'ضمانت اصالت',
      description: 'تضمین ۱۰۰٪ اصل بودن تمامی قطعات'
    },
    {
      icon: '🔄',
      title: 'بازگشت آسان',
      description: '۱۲ ماه گارانتی بازگشت کالا بدون قید و شرط'
    },
    {
      icon: '🎧',
      title: 'پشتیبانی ۲۴/۷',
      description: 'مشاوره رایگان قبل و بعد از خرید'
    },
    {
      icon: '💰',
      title: 'بهترین قیمت',
      description: 'تضمین بهترین قیمت بازار با امکان مقایسه'
    }
  ]

  return (
    <section style={{
      padding: '6rem 0',
      background: '#ffffff'
    }}>
      <div className="container">
        <h2 className="section-title">چرا اتو پارت؟</h2>
        <p className="section-subtitle">
          ما با ارائه خدمات منحصر به فرد، تجربه‌ای متفاوت از خرید قطعات خودرو را برای شما فراهم می‌کنیم
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem'
        }} className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card"
              style={{
                textAlign: 'center',
                transition: 'all 0.4s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6'
                e.currentTarget.style.transform = 'translateY(-10px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 30px rgba(30, 64, 175, 0.3)',
                fontSize: '2.5rem'
              }}>
                {feature.icon}
              </div>
              
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '800',
                color: '#1f2937',
                marginBottom: '0.75rem'
              }}>
                {feature.title}
              </h3>
              
              <p style={{
                color: '#6b7280',
                lineHeight: '1.7',
                fontSize: '0.95rem'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Features
