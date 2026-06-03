'use client'

import { useEffect, useState } from 'react'
import { Zap, MessageCircle, MapPin, Phone } from 'lucide-react'
import { SHOP_NAME, WHATSAPP_NUMBER } from '@/config/constants'

export default function Footer() {
  const [year, setYear] = useState(2025)
  useEffect(() => { setYear(new Date().getFullYear()) }, [])
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour TechShop CI ! 👋\nJe souhaite avoir des informations sur vos produits.')}`

  return (
    <footer id="footer" style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-card)',
      padding: '3rem 0 2rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2.5rem', display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} color="#fff" fill="#fff" />
            </div>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)' }}>{SHOP_NAME}</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: '280px' }}>
            Votre boutique d&apos;électronique de confiance à Abidjan. Produits authentiques, garantis et livrés rapidement.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1rem' }}>
            Contact
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-green)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
              <MessageCircle size={16} />
              WhatsApp — Commandez en ligne
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              <MapPin size={16} />
              Abidjan, Côte d&apos;Ivoire
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              <Phone size={16} />
              +225 07 00 00 00 00
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)', fontSize: '1rem' }}>
            Commandez maintenant
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: 1.6 }}>
            Posez vos questions, vérifiez la disponibilité ou passez commande directement sur WhatsApp.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px', borderRadius: '10px', textDecoration: 'none',
              background: 'rgba(37,211,102,0.15)', color: 'var(--accent-green)',
              border: '1px solid rgba(37,211,102,0.3)', fontWeight: 600, fontSize: '0.875rem',
            }}>
            <MessageCircle size={16} />
            Ouvrir WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 2.5rem 0', marginTop: '2.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          © {year} {SHOP_NAME}. Tous droits réservés.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          🇨🇮 Fait avec ❤️ à Abidjan
        </p>
      </div>
    </footer>
  )
}
