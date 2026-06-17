const conseils = [
  {
    num: '01',
    title: 'Hygiène des pieds',
    text: "L'hygiène est le premier pas pour des pieds en bonne santé. Lavez vos pieds quotidiennement, au minimum 1x par jour.",
  },
  {
    num: '02',
    title: 'Bien sécher',
    text: 'Après le lavage, séchez bien vos pieds avec une serviette, surtout entre les orteils pour éviter les mycoses.',
  },
  {
    num: '03',
    title: 'Changer de chaussettes',
    text: 'Changez de chaussettes plusieurs fois par jour si nécessaire pour maintenir une hygiène optimale.',
  },
  {
    num: '04',
    title: 'Fibres naturelles',
    text: 'Portez des chaussettes en fibre naturelle pour laisser respirer votre peau et éviter la transpiration excessive.',
  },
]

export default function Conseils() {
  return (
    <section
      id="conseils"
      style={{ padding: '5rem', background: 'var(--beige)' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
          }}
        >
          Nos conseils bien-être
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
          Prenez soin de vous au quotidien
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
        }}
      >
        {conseils.map((c) => (
          <div
            key={c.num}
            style={{
              background: '#fff',
              padding: '2rem 1.5rem',
              borderBottom: '2px solid var(--gold-light)',
              transition: 'border-color 0.25s',
            }}
            className="conseil-card"
          >
            <div
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontSize: '2.5rem',
                fontWeight: 300,
                color: 'var(--gold-light)',
                marginBottom: '0.5rem',
              }}
            >
              {c.num}
            </div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--dark)',
                marginBottom: '0.5rem',
              }}
            >
              {c.title}
            </div>
            <div
              style={{
                fontSize: '0.82rem',
                color: 'var(--mid)',
                lineHeight: 1.7,
              }}
            >
              {c.text}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .conseil-card:hover {
          border-color: var(--gold) !important;
        }
        @media (max-width: 900px) {
          #conseils {
            padding: 4rem 1.5rem !important;
          }
          #conseils > div:last-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
