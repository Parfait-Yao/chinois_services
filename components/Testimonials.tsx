'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Kouassi Fernand',
    role: 'Entrepreneur, Cocody',
    avatar: 'KF',
    rating: 5,
    text: 'J\'ai commandé un iPhone 16 Pro via WhatsApp, livré le lendemain matin à Cocody. Produit 100% authentique avec boîte scellée. Service vraiment top !',
    product: 'iPhone 16 Pro 256 Go',
    color: '#6C63FF',
  },
  {
    id: 2,
    name: 'Aminata Diallo',
    role: 'Étudiante, Yopougon',
    avatar: 'AD',
    rating: 5,
    text: 'Les AirPods Pro que j\'ai achetés sont exactement comme sur le site. Prix compétitif, vendeur très réactif sur WhatsApp. Je recommande à 100% !',
    product: 'AirPods Pro 2ème génération',
    color: '#00D4FF',
  },
  {
    id: 3,
    name: 'Jean-Marc Koné',
    role: 'Ingénieur, Plateau',
    avatar: 'JK',
    rating: 5,
    text: 'Commandé le Samsung S25 Ultra en promo. Livraison rapide, emballage soigné, garantie fournie. TechShop CI est désormais ma boutique de confiance à Abidjan.',
    product: 'Samsung Galaxy S25 Ultra',
    color: '#25D366',
  },
  {
    id: 4,
    name: 'Fatoumata Bamba',
    role: 'Médecin, Angré',
    avatar: 'FB',
    rating: 5,
    text: 'Très satisfaite du Sony WH-1000XM5. La réduction de bruit est bluffante ! La commande était simple via WhatsApp et la livraison en moins de 24h.',
    product: 'Sony WH-1000XM5',
    color: '#FFB347',
  },
  {
    id: 5,
    name: 'Serge Ouattara',
    role: 'Directeur commercial, Marcory',
    avatar: 'SO',
    rating: 5,
    text: 'J\'ai acheté plusieurs accessoires : powerbank, câble USB-C, support voiture. Tout est de qualité. Les prix sont corrects et la livraison impeccable.',
    product: 'Powerbank Baseus 65W',
    color: '#FF6B9D',
  },
  {
    id: 6,
    name: 'Christelle N\'Dri',
    role: 'Commerciale, Abobo',
    avatar: 'CN',
    rating: 5,
    text: 'J\'avais peur de commander en ligne mais TechShop CI m\'a rassurée. Photos des produits envoyées avant livraison, facture fournie. Vraiment professionnel !',
    product: 'iPhone 15 128 Go',
    color: '#6C63FF',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? '#FFB347' : 'none'}
          stroke={i < count ? '#FFB347' : '#555'}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const VISIBLE = 3
  const total = testimonials.length

  const go = (dir: number) => {
    setDirection(dir)
    setCurrent(c => (c + dir + total) % total)
  }

  const visible = Array.from({ length: VISIBLE }, (_, i) => testimonials[(current + i) % total])

  return (
    <section style={{ padding: '6rem 0', background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2.5rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ fontSize: '0.75rem', color: 'var(--accent-violet)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.75rem' }}>
            Témoignages
          </p>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Ce que disent nos clients
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto' }}>
            Des centaines de clients satisfaits à Abidjan et partout en Côte d&apos;Ivoire.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ position: 'relative' }}>
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {visible.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    padding: '1.75rem',
                    borderRadius: '16px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                    display: 'flex', flexDirection: 'column', gap: '1rem',
                    position: 'relative', overflow: 'hidden',
                  }}
                >
                  {/* Quote icon background */}
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', opacity: 0.06 }}>
                    <Quote size={56} color={t.color} fill={t.color} />
                  </div>

                  {/* Top: avatar + name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, ${t.color}33, ${t.color}66)`,
                      border: `2px solid ${t.color}55`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '0.85rem',
                      color: t.color,
                    }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                        {t.name}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {t.role}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <Stars count={t.rating} />

                  {/* Text */}
                  <p style={{ fontSize: '0.9rem', color: 'rgba(240,240,240,0.75)', lineHeight: 1.7, flex: 1 }}>
                    &ldquo;{t.text}&rdquo;
                  </p>

                  {/* Product tag */}
                  <div style={{
                    display: 'inline-flex', alignSelf: 'flex-start',
                    padding: '4px 12px', borderRadius: '999px',
                    background: `${t.color}12`,
                    border: `1px solid ${t.color}33`,
                    fontSize: '0.72rem', fontWeight: 600, color: t.color,
                  }}>
                    ✓ {t.product}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '2.5rem' }}>
          <button
            onClick={() => go(-1)}
            aria-label="Précédent"
            style={{
              width: '40px', height: '40px', borderRadius: '50%',
              border: '1px solid var(--border)', background: 'var(--bg-card)',
              cursor: 'pointer', color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-violet)'; e.currentTarget.style.color = 'var(--accent-violet)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                style={{
                  width: i === current ? '22px' : '7px', height: '7px',
                  borderRadius: '999px', border: 'none', cursor: 'pointer', padding: 0,
                  background: i === current ? 'var(--accent-violet)' : 'var(--border)',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            aria-label="Suivant"
            style={{
              width: '40px', height: '40px', borderRadius: '50%',
              border: '1px solid var(--border)', background: 'var(--bg-card)',
              cursor: 'pointer', color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-violet)'; e.currentTarget.style.color = 'var(--accent-violet)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            display: 'flex', justifyContent: 'center', gap: '2.5rem',
            marginTop: '3.5rem', flexWrap: 'wrap',
          }}
        >
          {[
            { value: '500+', label: 'Clients satisfaits' },
            { value: '4.9/5', label: 'Note moyenne' },
            { value: '98%', label: 'Recommandent' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.6rem',
                background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
