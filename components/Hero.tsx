'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import { SHOP_TAGLINE } from '@/config/constants'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1600&q=90',
    tag: 'Nouveau',
    title: 'iPhone 16 Pro',
    subtitle: 'La puce A18 Pro. La caméra qui redéfinit tout.',
    cta: 'Découvrir',
    accent: 'var(--accent-violet)',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1600&q=90',
    tag: 'Nouveau',
    title: 'Galaxy S25 Ultra',
    subtitle: 'S Pen intégré. Galaxy AI. Performance ultime.',
    cta: 'Explorer',
    accent: 'var(--accent-cyan)',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1610438235354-a6ae5528385c?w=1600&q=90',
    tag: 'Populaire',
    title: 'AirPods Pro 2',
    subtitle: 'Réduction de bruit adaptative. Son immersif.',
    cta: 'Écouter',
    accent: '#FF6B9D',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=1600&q=90',
    tag: 'Populaire',
    title: 'Sony WH-1000XM5',
    subtitle: 'La référence absolue en réduction de bruit.',
    cta: 'Voir le produit',
    accent: '#FFB347',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=1600&q=90',
    tag: 'Top vente',
    title: 'Powerbank 65W',
    subtitle: "20 000 mAh. Rechargez tout, n'importe où.",
    cta: 'Commander',
    accent: 'var(--accent-cyan)',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = useCallback((idx: number, dir: number) => {
    setDirection(dir)
    setCurrent(idx)
  }, [])

  const next = useCallback(() => {
    go((current + 1) % slides.length, 1)
  }, [current, go])

  const prev = useCallback(() => {
    go((current - 1 + slides.length) % slides.length, -1)
  }, [current, go])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, paused])

  const slide = slides[current]

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <section
      style={{ position: 'relative', height: '100vh', minHeight: '560px', overflow: 'hidden' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ position: 'absolute', inset: 0 }}
        >
          {/* Image */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            sizes="100vw"
          />
          {/* Dark overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, rgba(10,10,15,0.85) 0%, rgba(10,10,15,0.5) 50%, rgba(10,10,15,0.2) 100%)',
          }} />
        </motion.div>
      </AnimatePresence>

      {/* Content — centred with horizontal margin */}
      <div style={{
        position: 'relative', zIndex: 10,
        height: '100%', display: 'flex', alignItems: 'center',
        maxWidth: '1200px', margin: '0 auto', padding: '0 2.5rem',
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id + '-text'}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ maxWidth: '600px' }}
          >
            {/* Tag badge */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '5px 14px', borderRadius: '999px', marginBottom: '1.5rem',
                border: `1px solid ${slide.accent}66`,
                background: `${slide.accent}18`,
              }}
            >
              <Zap size={13} style={{ color: slide.accent }} />
              <span style={{ fontSize: '0.75rem', color: slide.accent, fontWeight: 600 }}>
                {slide.tag}
              </span>
            </motion.div>

            <h1 style={{
              fontFamily: 'var(--font-syne)', fontWeight: 800,
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              lineHeight: 1.05, marginBottom: '1rem',
              color: 'var(--text-primary)',
            }}>
              {slide.title}
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'rgba(240,240,240,0.75)',
              marginBottom: '2.5rem', lineHeight: 1.65, maxWidth: '460px',
            }}>
              {slide.subtitle}
            </p>

            <p style={{ fontSize: '0.85rem', color: 'rgba(240,240,240,0.5)', marginBottom: '2rem' }}>
              {SHOP_TAGLINE}
            </p>

            <motion.a
              href="#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '14px 36px', borderRadius: '12px', textDecoration: 'none',
                background: `linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))`,
                color: '#fff', fontWeight: 700, fontSize: '1rem',
                boxShadow: '0 0 32px rgba(108,99,255,0.45)',
              }}
            >
              <ShoppingBag size={18} />
              {slide.cta}
            </motion.a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Slide précédent"
        style={{
          position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', zIndex: 20,
          width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(8px)',
          cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(108,99,255,0.5)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(10,10,15,0.5)')}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={next}
        aria-label="Slide suivant"
        style={{
          position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', zIndex: 20,
          width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(8px)',
          cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(108,99,255,0.5)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(10,10,15,0.5)')}
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots + progress bar */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
      }}>
        {/* Dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(i, i > current ? 1 : -1)}
              aria-label={`Aller au slide ${i + 1}`}
              style={{
                width: i === current ? '28px' : '8px',
                height: '8px', borderRadius: '999px', border: 'none', cursor: 'pointer',
                background: i === current ? 'var(--accent-violet)' : 'rgba(255,255,255,0.3)',
                transition: 'all 0.35s ease',
                padding: 0,
              }}
            />
          ))}
        </div>
        {/* Progress bar */}
        <div style={{ width: '120px', height: '2px', background: 'rgba(255,255,255,0.15)', borderRadius: '1px', overflow: 'hidden' }}>
          <motion.div
            key={current + '-bar'}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: paused ? 0 : 5, ease: 'linear' }}
            style={{ height: '100%', background: 'var(--accent-violet)', borderRadius: '1px' }}
          />
        </div>
      </div>

      {/* Slide counter */}
      <div style={{
        position: 'absolute', top: '50%', right: '3rem', transform: 'translateY(-50%)',
        zIndex: 20, display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.4rem', color: '#fff' }}>
          {String(current + 1).padStart(2, '0')}
        </span>
        <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.2)' }} />
        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>
          {String(slides.length).padStart(2, '0')}
        </span>
      </div>
    </section>
  )
}
