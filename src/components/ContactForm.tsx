'use client'

import { useState } from 'react'
import { getSupabase } from '@/lib/supabase'

const services = [
  'Skin Care',
  'Nail Salon',
  'Pedicure Salon',
  'Hair Salon',
  'Aesthetics Salon',
  'Massage Therapy',
]

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    const supabase = getSupabase()
    if (!supabase) {
      setStatus('error')
      return
    }
    const { error } = await supabase.from('contact_messages').insert([form])

    if (error) {
      console.error(error)
      setStatus('error')
    } else {
      setStatus('success')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.85rem 1rem',
    border: '1px solid #ddd5c8',
    borderRadius: '2px',
    fontSize: '0.85rem',
    background: '#fff',
    color: 'var(--text)',
    outline: 'none',
    fontFamily: 'var(--font-jost), sans-serif',
  }

  return (
    <section
      style={{
        padding: '6rem 5rem',
        background: 'var(--cream)',
      }}
    >
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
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
            Prendre rendez-vous
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontSize: '2.4rem',
              fontWeight: 300,
              color: 'var(--dark)',
              lineHeight: 1.2,
            }}
          >
            Contactez-nous
          </h2>
          <div
            style={{
              width: '40px',
              height: '1px',
              background: 'var(--gold)',
              margin: '1.5rem auto 0',
            }}
          />
        </div>

        {status === 'success' ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem',
              background: '#fff',
              borderBottom: '2px solid var(--gold)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontSize: '1.8rem',
                color: 'var(--dark)',
                marginBottom: '1rem',
              }}
            >
              Message envoyé ✦
            </p>
            <p style={{ color: 'var(--mid)', fontSize: '0.9rem' }}>
              Nous vous contacterons très prochainement.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', display: 'block', marginBottom: '0.5rem' }}>
                  Nom *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', display: 'block', marginBottom: '0.5rem' }}>
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', display: 'block', marginBottom: '0.5rem' }}>
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', display: 'block', marginBottom: '0.5rem' }}>
                  Service
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="">Choisir un service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', display: 'block', marginBottom: '0.5rem' }}>
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            {status === 'error' && (
              <p style={{ color: '#c0392b', fontSize: '0.8rem' }}>
                Une erreur est survenue. Veuillez réessayer.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              style={{
                background: 'var(--dark)',
                color: '#fff',
                padding: '1rem 2rem',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                border: 'none',
                borderRadius: '2px',
                cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                opacity: status === 'loading' ? 0.7 : 1,
                fontFamily: 'var(--font-jost), sans-serif',
              }}
            >
              {status === 'loading' ? 'Envoi...' : 'Envoyer le message'}
            </button>
          </form>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          section > div > form > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
