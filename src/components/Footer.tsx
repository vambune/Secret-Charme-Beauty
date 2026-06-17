import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      style={{
        background: '#1a1210',
        padding: '3rem 5rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        alignItems: 'center',
        gap: '2rem',
      }}
    >
      <div>
        <Image
          src="/images/logo.jpeg"
          alt="Institut Charme Secret Beauty"
          width={60}
          height={60}
          style={{ objectFit: 'contain', opacity: 0.85 }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {[
          { href: '#services', label: 'Nos services' },
          { href: '#about', label: 'À propos' },
          { href: '#conseils', label: 'Conseils beauté' },
          {
            href: 'https://www.facebook.com/Charme.SB/',
            label: 'Facebook',
            external: true,
          },
        ].map(({ href, label, external }) => (
          external ? (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              {label}
            </a>
          ) : (
            <Link
              key={href}
              href={href}
              style={{
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              {label}
            </Link>
          )
        ))}
      </div>

      <div style={{ textAlign: 'right' }}>
        <a
          href="https://www.facebook.com/Charme.SB/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            textDecoration: 'none',
          }}
        >
          Facebook
        </a>
      </div>

      <div
        style={{
          gridColumn: '1 / -1',
          textAlign: 'center',
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          color: 'rgba(255,255,255,0.25)',
          paddingTop: '2rem',
          borderTop: '0.5px solid rgba(255,255,255,0.08)',
          marginTop: '1rem',
        }}
      >
        © 2026 Institut Charme Secret Beauty · Blvd Jamar 35, 1060 Brussels · 0495 57 59 99
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            padding: 2rem !important;
          }
          footer > div:last-child {
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  )
}
