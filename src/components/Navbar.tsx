'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(250,247,242,0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '0.5px solid #ddd5c8',
        padding: '1rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <Image
          src="/images/logo.jpeg"
          alt="Institut Charme Secret Beauty"
          width={52}
          height={52}
          style={{ objectFit: 'contain' }}
        />
      </div>

      <ul
        style={{
          display: 'flex',
          gap: '2.5rem',
          listStyle: 'none',
        }}
        className="nav-links-desktop"
      >
        {[
          { href: '#services', label: 'Services' },
          { href: '#about', label: 'À propos' },
          { href: '#conseils', label: 'Conseils' },
          { href: '#contact', label: 'Contact' },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              style={{
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--mid)',
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--mid)')}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <a
        href="https://www.facebook.com/Charme.SB/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: 'var(--dark)',
          color: '#fff',
          padding: '0.6rem 1.4rem',
          borderRadius: '2px',
          fontSize: '0.7rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          transition: 'background 0.25s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--gold)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--dark)')}
      >
        Réserver
      </a>

      <style>{`
        @media (max-width: 900px) {
          .nav-links-desktop { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
