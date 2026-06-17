import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section
      style={{
        paddingTop: '80px',
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          background: 'var(--beige)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '5rem 4rem 5rem 5rem',
        }}
      >
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '2rem',
          }}
        >
          Institut de beauté · Bruxelles
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '4rem',
            fontWeight: 300,
            lineHeight: 1.1,
            color: 'var(--dark)',
            marginBottom: '1.5rem',
          }}
        >
          Sublimez
          <em
            style={{
              fontStyle: 'italic',
              display: 'block',
              color: 'var(--gold)',
            }}
          >
            votre beauté
          </em>
        </h1>
        <p
          style={{
            fontSize: '0.9rem',
            lineHeight: 1.9,
            color: 'var(--mid)',
            marginBottom: '2.5rem',
            maxWidth: '380px',
          }}
        >
          Un institut dédié à votre bien-être, où chaque soin est pensé avec soin et
          expertise pour révéler votre beauté naturelle.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="https://www.facebook.com/Charme.SB/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'var(--dark)',
              color: '#fff',
              padding: '0.85rem 2rem',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: '2px',
              display: 'inline-block',
            }}
          >
            Prendre rendez-vous
          </a>
          <Link
            href="#services"
            style={{
              border: '1px solid var(--dark)',
              color: 'var(--dark)',
              padding: '0.85rem 2rem',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: '2px',
              display: 'inline-block',
            }}
          >
            Découvrir nos soins
          </Link>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateRows: '1fr 1fr',
          overflow: 'hidden',
        }}
      >
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <Image
            src="/images/hero-massage.jpeg"
            alt="Massage thérapeutique"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
          }}
        >
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <Image
              src="/images/hero-nail.jpeg"
              alt="Nail salon"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <Image
              src="/images/hero-pedicure.jpeg"
              alt="Pedicure"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          section {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          section > div:first-child {
            padding: 6rem 2rem 3rem !important;
          }
          section > div:first-child h1 {
            font-size: 2.8rem !important;
          }
          section > div:last-child {
            grid-template-rows: 200px 120px !important;
          }
        }
      `}</style>
    </section>
  )
}
