'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ShoppingBag, Plus, Minus, MessageCircle } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { WHATSAPP_NUMBER } from '@/config/constants'

function formatPrice(price: number) {
  return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA'
}

function buildCartWhatsAppUrl(items: ReturnType<typeof useCartStore.getState>['items'], total: number) {
  const lines = items.map(i =>
    `• ${i.product.name} × ${i.quantity} — ${new Intl.NumberFormat('fr-FR').format(i.product.price * i.quantity)} FCFA`
  ).join('\n')
  const msg = `Bonjour TechShop CI ! 👋\n\n🛒 *Ma commande :*\n\n${lines}\n\n━━━━━━━━━━━━━━━━━━\n💰 *Total : ${new Intl.NumberFormat('fr-FR').format(total)} FCFA*\n━━━━━━━━━━━━━━━━━━\n\nMerci de confirmer la disponibilité et les modalités de livraison à Abidjan.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

export default function CartDrawer() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const { isOpen, closeCart, items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore()
  const total = totalPrice()

  // Ne rien rendre côté serveur pour éviter le mismatch d'hydratation
  if (!mounted) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            style={{
              position: 'fixed', inset: 0, zIndex: 60,
              background: 'rgba(0,0,0,0.85)',
            }}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 70,
              width: 'min(420px, 100vw)',
              background: 'var(--bg-card)',
              borderLeft: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                Mon panier {items.length > 0 && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({items.length})</span>}
              </h2>
              <button onClick={closeCart} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
              {items.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', color: 'var(--text-muted)' }}>
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p style={{ fontWeight: 500 }}>Votre panier est vide</p>
                  <a href="#products" onClick={closeCart} style={{ color: 'var(--accent-violet)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
                    Voir les produits →
                  </a>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {items.map(({ product, quantity }) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      style={{
                        display: 'flex', gap: '12px', padding: '12px',
                        borderRadius: '12px', background: 'var(--bg-card-hover)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {/* Image */}
                      <div style={{ position: 'relative', width: '64px', height: '64px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                        <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} sizes="64px" />
                      </div>
                      {/* Info */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {product.name}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {formatPrice(product.price)}
                        </p>
                        {/* Qty controls */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                          <button onClick={() => updateQuantity(product.id, quantity - 1)}
                            style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Minus size={12} />
                          </button>
                          <span style={{ minWidth: '20px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{quantity}</span>
                          <button onClick={() => updateQuantity(product.id, quantity + 1)}
                            style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--border)', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Plus size={12} />
                          </button>
                          <span style={{ marginLeft: 'auto', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {formatPrice(product.price * quantity)}
                          </span>
                          <button onClick={() => removeItem(product.id)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#FF5050', padding: '2px' }}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Total */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Sous-total</span>
                  <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                    {formatPrice(total)}
                  </span>
                </div>
                {/* WhatsApp order */}
                <motion.a
                  href={buildCartWhatsAppUrl(items, total)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '14px', borderRadius: '12px', textDecoration: 'none',
                    background: 'linear-gradient(135deg, rgba(37,211,102,0.9), rgba(37,211,102,0.7))',
                    color: '#fff', fontWeight: 700, fontSize: '1rem',
                    boxShadow: '0 0 20px rgba(37,211,102,0.3)',
                  }}
                >
                  <MessageCircle size={20} />
                  Commander via WhatsApp
                </motion.a>
                {/* Clear */}
                <button onClick={clearCart}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#FF5050', fontSize: '0.8rem', textAlign: 'center', opacity: 0.7 }}>
                  Vider le panier
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
