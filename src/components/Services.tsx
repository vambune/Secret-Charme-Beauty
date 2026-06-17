import Image from 'next/image'

const services = [
  {
    name: 'Skin Care',
    sub: 'Facial treatment',
    image: '/images/service-skincare.jpeg',
    alt: 'Soin du visage',
  },
  {
    name: 'Nail Salon',
    sub: 'Manucure & Nail art',
    image: '/images/hero-nail.jpeg',
    alt: 'Nail salon',
  },
  {
    name: 'Pedicure Salon',
    sub: 'Footcare specialist',
    image: '/images/hero-pedicure.jpeg',
    alt: 'Pedicure',
  },
  {
    name: 'Hair Salon',
    sub: 'Cutting & Hair treatment',
    image: '/images/service-hair.jpeg',
    alt: 'Hair salon',
  },
  {
    name: 'Aesthetics Salon',
    sub: 'Hair removal & Brow design',
    image: '/images/service-aesthetics.jpeg',
    alt: 'Épilation',
  },
  {
    name: 'Massage Therapy',
    sub: 'Relaxing, draining & sculpting',
    image: '/images/service-massage.jpeg',
    alt: 'Massage',
  },
]

export default function Services() {
  return (
    <section
      id="services"
      style={{ padding: '6rem 5rem', background: '#fff' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
          }}
        >
          Ce que nous proposons
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '2.8rem',
            fontWeight: 300,
            color: 'var(--dark)',
            lineHeight: 1.2,
          }}
        >
          Nos prestations
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5px',
          background: '#e8ddd5',
        }}
      >
        {services.map((service) => (
          <div
            key={service.name}
            style={{
              background: '#fff',
              overflow: 'hidden',
              position: 'relative',
              cursor: 'pointer',
            }}
            className="service-item"
          >
            <div style={{ position: 'relative', height: '280px' }}>
              <Image
                src={service.image}
                alt={service.alt}
                fill
                style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                className="service-img"
              />
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.5rem',
                background: 'linear-gradient(transparent, rgba(42,31,28,0.85))',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-cormorant), serif',
                  fontSize: '1.4rem',
                  fontWeight: 300,
                  color: '#fff',
                  letterSpacing: '0.05em',
                }}
              >
                {service.name}
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.7)',
                  marginTop: '0.3rem',
                }}
              >
                {service.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .service-item:hover .service-img {
          transform: scale(1.04);
        }
        @media (max-width: 900px) {
          #services {
            padding: 4rem 1.5rem !important;
          }
          #services > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
