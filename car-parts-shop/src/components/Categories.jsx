function Categories() {
  const categories = [
    { name: 'موتور و قطعات', icon: '⚙️', count: '۱۲,۴۵۰' },
    { name: 'سیستم ترمز', icon: '🛑', count: '۸,۳۲۰' },
    { name: 'جلوبندی و تعلیق', icon: '🔧', count: '۶,۷۸۰' },
    { name: 'برق و الکترونیک', icon: '⚡', count: '۹,۵۴۰' },
    { name: 'بدنه و تزئینات', icon: '🚗', count: '۵,۲۳۰' },
    { name: 'روغن و مایعات', icon: '💧', count: '۴,۸۹۰' },
    { name: 'فیلترها', icon: '🔍', count: '۳,６７０' },
    { name: 'لاستیک و رینگ', icon: '🎯', count: '۲,۴۵۰' }
  ]

  return (
    <section id="categories" style={{
      padding: '6rem 0',
      background: '#f9fafb'
    }}>
      <div className="container">
        <h2 className="section-title">دسته‌بندی محصولات</h2>
        <p className="section-subtitle">
          تمامی قطعات مورد نیاز خودروی خود را در دسته‌بندی‌های متنوع پیدا کنید
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem'
        }} className="categories-grid">
          {categories.map((category, index) => (
            <div
              key={index}
              className="card"
              style={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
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
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #1e40af 0%, #3b82f6 100%)',
                transform: 'scaleX(0)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.parentElement.querySelector('div[style*="height: 4px"]').style.transform = 'scaleX(1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.parentElement.querySelector('div[style*="height: 4px"]').style.transform = 'scaleX(0)'
              }}
              />
              
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem',
                textAlign: 'center'
              }}>
                {category.icon}
              </div>
              
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#1f2937',
                textAlign: 'center',
                marginBottom: '0.5rem'
              }}>
                {category.name}
              </h3>
              
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                textAlign: 'center'
              }}>
                {category.count} محصول
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn btn-primary">
            مشاهده همه دسته‌بندی‌ها
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .categories-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .categories-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Categories
