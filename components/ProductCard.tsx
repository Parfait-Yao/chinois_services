'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Check, MessageCircle } from 'lucide-react'
import { Product } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { WHATSAPP_NUMBER } from '@/config/constants'

function formatPrice(price: number) {
  return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA'
}

function buildWhatsAppUrl(product: Product) {
  const msg = `Bonjour TechShop CI ! 👋\n\nJe suis intéressé(e) par ce produit :\n\n📱 *${product.name}*\n🏷️ Marque : ${product.brand}\n💰 Prix : ${formatPrice(product.price)}\n📋 Caractéristiques :\n${product.specs.map(s => `   • ${s}`).join('\n')}\n\nPouvez-vous confirmer la disponibilité et le délai de livraison ? Merci !`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

const badgeColors: Record<string, { bg: string; color: string }> = {
  Nouveau: { bg: 'rgba(0,212,255,0.15)', color: 'var(--accent-cyan)' },
  Promo: { bg: 'rgba(255,80,80,0.15)', color: '#FF5050' },
  Populaire: { bg: 'rgba(108,99,255,0.2)', color: 'var(--accent-violet)' },
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore()
  const [added, setAdded] = useState(false)
  const [hovered, setHovered] = useState(false)

  const handleAddToCart = () => {
    if (!product.inStock) return
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        borderRadius: '16px', overflow: 'hidden',
        background: 'var(--bg-card)',
        border: hovered ? '1px solid var(--accent-violet)' : '1px solid var(--border)',
        boxShadow: hovered ? '0 0 24px rgba(108,99,255,0.2)' : 'none',
        transition: 'border-color 0.25s, box-shadow 0.25s',
        display: 'flex', flexDirection: 'column',
        opacity: product.inStock ? 1 : 0.6,
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: 'var(--bg-card-hover)' }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badges */}
        <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {product.badge && (
            <span style={{
              padding: '3px 10px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700,
              ...badgeColors[product.badge],
              backdropFilter: 'blur(8px)',
            }}>
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span style={{ padding: '3px 10px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700, background: 'rgba(0,0,0,0.6)', color: '#FF5050' }}>
              Rupture
            </span>
          )}
        </div>
        {/* Original price ribbon */}
        {product.originalPrice && (
          <span style={{
            position: 'absolute', top: '10px', right: '10px', padding: '3px 10px', borderRadius: '999px',
            fontSize: '0.7rem', fontWeight: 700, background: 'rgba(255,80,80,0.2)', color: '#FF5050',
          }}>
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--accent-violet)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
            {product.brand}
          </p>
          <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {product.name}
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.5 }}>
            {product.description}
          </p>
        </div>

        {/* Specs */}
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {product.specs.slice(0, 3).map((spec) => (
            <li key={spec} style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-cyan)', flexShrink: 0 }} />
              {spec}
            </li>
          ))}
        </ul>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 'auto' }}>
          <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <motion.button
            onClick={handleAddToCart}
            whileTap={product.inStock ? { scale: 0.95 } : {}}
            disabled={!product.inStock}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              padding: '10px', borderRadius: '10px', border: 'none', cursor: product.inStock ? 'pointer' : 'not-allowed',
              background: added ? 'rgba(0,212,255,0.15)' : 'rgba(108,99,255,0.15)',
              color: added ? 'var(--accent-cyan)' : 'var(--accent-violet)',
              fontWeight: 600, fontSize: '0.85rem',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
            {added ? 'Ajouté !' : 'Ajouter'}
          </motion.button>

          <motion.a
            href={buildWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={product.inStock ? { scale: 1.05 } : {}}
            whileTap={product.inStock ? { scale: 0.95 } : {}}
            onClick={(e) => { if (!product.inStock) e.preventDefault() }}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              padding: '10px', borderRadius: '10px', textDecoration: 'none',
              background: product.inStock ? 'rgba(37,211,102,0.15)' : 'rgba(136,136,170,0.1)',
              color: product.inStock ? 'var(--accent-green)' : 'var(--text-muted)',
              fontWeight: 600, fontSize: '0.85rem',
              cursor: product.inStock ? 'pointer' : 'not-allowed',
              pointerEvents: product.inStock ? 'auto' : 'none',
            }}
          >
            <MessageCircle size={16} />
            Acheter
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}
