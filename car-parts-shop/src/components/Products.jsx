function Products() {
  const products = [
    {
      id: 1,
      name: 'پکیج کامل ترمز پژو ۲۰۶',
      category: 'سیستم ترمز',
      cashPrice: 2450000,
      installmentPrice: 204000,
      months: 12,
      image: '🛑',
      discount: 30,
      badge: 'پرفروش'
    },
    {
      id: 2,
      name: 'روغن موتور توتال ۱۰W40',
      category: 'روغن و مایعات',
      cashPrice: 890000,
      installmentPrice: 74000,
      months: 12,
      image: '💧',
      discount: 15,
      badge: 'تخفیف ویژه'
    },
    {
      id: 3,
      name: 'شمع موتور NGK ایرانیوم',
      category: 'موتور و قطعات',
      cashPrice: 560000,
      installmentPrice: 47000,
      months: 12,
      image: '⚡',
      discount: 0,
      badge: 'جدید'
    },
    {
      id: 4,
      name: 'فیلتر هوای اصلی سایپا',
      category: 'فیلترها',
      cashPrice: 320000,
      installmentPrice: 27000,
      months: 12,
      image: '🔍',
      discount: 20,
      badge: ''
    },
    {
      id: 5,
      name: 'دیسک و صفحه کلاچ',
      category: 'موتور و قطعات',
      cashPrice: 4200000,
      installmentPrice: 350000,
      months: 12,
      image: '⚙️',
      discount: 25,
      badge: 'پیشنهاد ویژه'
    },
    {
      id: 6,
      name: 'کمک فنر جلو جک',
      category: 'جلوبندی و تعلیق',
      cashPrice: 1850000,
      installmentPrice: 154000,
      months: 12,
      image: '🔧',
      discount: 10,
      badge: ''
    }
  ]

  const formatPrice = (price) => {
    return price.toLocaleString('fa-IR')
  }

  return (
    <section id="products" style={{
      padding: '6rem 0',
      background: '#ffffff'
    }}>
      <div className="container">
        <h2 className="section-title">محصولات منتخب</h2>
        <p className="section-subtitle">
          بهترین قطعات با امکان خرید اقساطی و ضمانت اصالت
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem'
        }} className="products-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="card"
              style={{
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)'
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(30, 64, 175, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = ''
              }}
            >
              {/* Badges */}
              {product.discount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: 'white',
                  padding: '0.375rem 0.75rem',
                  borderRadius: '0.5rem',
                  fontWeight: '700',
                  fontSize: '0.875rem',
                  zIndex: 1
                }}>
                  {product.discount}٪ تخفیف
                </div>
              )}
              
              {product.badge && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  background: product.badge === 'جدید' ? 
                    'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 
                    'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                  padding: '0.375rem 0.75rem',
                  borderRadius: '0.5rem',
                  fontWeight: '700',
                  fontSize: '0.875rem',
                  zIndex: 1
                }}>
                  {product.badge}
                </div>
              )}

              {/* Product Image */}
              <div style={{
                width: '100%',
                height: '200px',
                background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                marginTop: '2rem'
              }}>
                <span style={{ fontSize: '6rem' }}>{product.image}</span>
              </div>

              {/* Category */}
              <p style={{
                fontSize: '0.875rem',
                color: '#6b7280',
                marginBottom: '0.5rem'
              }}>
                {product.category}
              </p>

              {/* Product Name */}
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '800',
                color: '#1f2937',
                marginBottom: '1rem',
                minHeight: '3rem'
              }}>
                {product.name}
              </h3>

              {/* Prices */}
              <div style={{
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                borderRadius: '1rem',
                padding: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem'
                }}>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>قیمت نقد:</span>
                  <span style={{ fontSize: '1.125rem', fontWeight: '800', color: '#1e40af' }}>
                    {formatPrice(product.cashPrice)} تومان
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.75rem',
                  borderTop: '2px dashed #bae6fd'
                }}>
                  <span style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: '600' }}>
                    اقساط {product.months} ماهه:
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#10b981' }}>
                    ماهانه {formatPrice(product.installmentPrice)} تومان
                  </span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button className="btn btn-primary" style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <span>افزودن به سبد</span>
                <span>🛒</span>
              </button>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn btn-secondary">
            مشاهده همه محصولات
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .products-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Products
