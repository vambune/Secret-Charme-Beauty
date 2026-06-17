import Image from 'next/image'

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '6rem 5rem',
        background: 'var(--cream)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Image
            src="/images/logo.jpeg"
            alt="Logo Institut Charme Secret Beauty"
            width={180}
            height={180}
            style={{ objectFit: 'contain', opacity: 0.9 }}
          />
        </div>
      </div>

      <div>
        <p
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
          }}
        >
          Notre histoire
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '2.4rem',
            fontWeight: 300,
            color: 'var(--dark)',
            marginBottom: '1.5rem',
            lineHeight: 1.2,
          }}
        >
          Institut Charme<br />Secret Beauty
        </h2>
        <div
          style={{
            width: '40px',
            height: '1px',
            background: 'var(--gold)',
            margin: '2rem 0',
          }}
        />
        <p
          style={{
            fontSize: '0.9rem',
            lineHeight: 1.9,
            color: 'var(--mid)',
            marginBottom: '1rem',
          }}
        >
          Bienvenue à l&apos;Institut Charme Secret Beauty, votre espace dédié à la beauté
          et au bien-être au cœur de Bruxelles. Notre équipe passionnée et experte vous
          accueille dans un cadre chaleureux pour des soins personnalisés.
        </p>
        <p
          style={{
            fontSize: '0.9rem',
            lineHeight: 1.9,
            color: 'var(--mid)',
            marginBottom: '1rem',
          }}
        >
          Que vous veniez pour un soin du visage, un massage, une pose d&apos;ongles ou une
          épilation, chaque prestation est réalisée avec les meilleurs produits et
          techniques pour sublimer votre beauté naturelle.
        </p>
        <a
          href="https://www.facebook.com/Charme.SB/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            marginTop: '1.5rem',
            background: 'var(--dark)',
            color: '#fff',
            padding: '0.85rem 2rem',
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: '2px',
          }}
        >
          Nous retrouver sur Facebook
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about {
            grid-template-columns: 1fr !important;
            padding: 4rem 2rem !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
