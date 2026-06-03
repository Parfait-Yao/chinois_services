'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/cartStore'
import { SHOP_NAME } from '@/config/constants'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [prevCount, setPrevCount] = useState(0)
  const [badgeBounce, setBadgeBounce] = useState(false)

  const { toggleCart, totalItems } = useCartStore()

  // On attend que le composant soit monté côté client avant
  // de lire le store (qui relit le localStorage) — évite le
  // mismatch d'hydratation SSR/client.
  useEffect(() => {
    setMounted(true)
  }, [])

  const count = mounted ? totalItems() : 0

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (count > prevCount) {
      setBadgeBounce(true)
      setTimeout(() => setBadgeBounce(false), 600)
    }
    setPrevCount(count)
  }, [count, prevCount, mounted])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(10,10,15,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={18} color="#fff" fill="#fff" />
            </div>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
              {SHOP_NAME}
            </span>
          </Link>

          {/* Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <Link
              href="#products"
              style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Produits
            </Link>
            <Link
              href="#footer"
              style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Contact
            </Link>

            {/* Bouton panier */}
            <button
              onClick={toggleCart}
              style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--text-primary)' }}
              aria-label="Ouvrir le panier"
            >
              <ShoppingCart size={22} />

              {/* Badge — rendu uniquement après montage pour éviter le mismatch SSR */}
              {mounted && (
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0 }}
                      animate={badgeBounce ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        position: 'absolute', top: '2px', right: '2px',
                        background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))',
                        color: '#fff', borderRadius: '50%',
                        width: '18px', height: '18px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.65rem', fontWeight: 700, lineHeight: 1,
                      }}
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
