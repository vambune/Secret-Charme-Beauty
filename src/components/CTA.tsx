'use client'

export default function CTA() {
  return (
    <section
      style={{
        background: 'var(--dark)',
        padding: '6rem 5rem',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-cormorant), serif',
          fontSize: '3rem',
          fontWeight: 300,
          color: '#fff',
          marginBottom: '1rem',
        }}
      >
        Réservez votre soin
      </h2>
      <p
        style={{
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.6)',
          marginBottom: '3rem',
          letterSpacing: '0.05em',
        }}
      >
        Contactez-nous sur Facebook pour prendre rendez-vous
      </p>
      <a
        href="https://www.facebook.com/Charme.SB/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: 'var(--gold)',
          color: '#fff',
          padding: '1rem 3rem',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          borderRadius: '2px',
          display: 'inline-block',
          transition: 'opacity 0.25s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        Contacter l&apos;institut
      </a>

      <style>{`
        @media (max-width: 900px) {
          section {
            padding: 4rem 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
