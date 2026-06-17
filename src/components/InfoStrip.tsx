export default function InfoStrip() {
  return (
    <div
      id="contact"
      style={{
        background: 'var(--dark)',
        color: '#fff',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          padding: '3rem 2rem',
          borderRight: '0.5px solid rgba(255,255,255,0.1)',
        }}
      >
        <div style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '1rem' }}>✦</div>
        <div
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            marginBottom: '0.6rem',
          }}
        >
          Adresse
        </div>
        <div style={{ fontSize: '0.95rem', color: '#f5f0ee', lineHeight: 1.7 }}>
          Boulevard Jamar 35<br />1060 Brussels, Belgique
        </div>
      </div>

      <div
        style={{
          padding: '3rem 2rem',
          borderRight: '0.5px solid rgba(255,255,255,0.1)',
        }}
      >
        <div style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '1rem' }}>✦</div>
        <div
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            marginBottom: '0.6rem',
          }}
        >
          Horaires
        </div>
        <div style={{ fontSize: '0.95rem', color: '#f5f0ee', lineHeight: 1.7 }}>
          Lun – Sam<br />Sur rendez-vous
        </div>
      </div>

      <div style={{ padding: '3rem 2rem' }}>
        <div style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '1rem' }}>✦</div>
        <div
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            marginBottom: '0.6rem',
          }}
        >
          Contact
        </div>
        <div style={{ fontSize: '0.95rem', color: '#f5f0ee', lineHeight: 1.7 }}>
          <a
            href="tel:+32495575999"
            style={{ color: 'var(--gold)', textDecoration: 'none' }}
          >
            0495 57 59 99
          </a>
          <br />
          <a
            href="https://www.facebook.com/Charme.SB/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'rgba(255,255,255,0.45)',
              textDecoration: 'none',
              fontSize: '0.8rem',
            }}
          >
            Facebook Messenger
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact {
            grid-template-columns: 1fr !important;
          }
          #contact > div {
            border-right: none !important;
            border-bottom: 0.5px solid rgba(255,255,255,0.1);
          }
        }
      `}</style>
    </div>
  )
}
