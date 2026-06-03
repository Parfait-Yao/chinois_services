'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { Category } from '@/types'
import CategoryFilter from './CategoryFilter'
import ProductCard from './ProductCard'

const container = {
  hidden: {},
  show: { transition: { delayChildren: 0.05, staggerChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')

  const filtered = useMemo(
    () => activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory),
    [activeCategory]
  )

  const counts = useMemo(() => {
    const base = { all: products.length } as Record<Category | 'all', number>
    for (const cat of ['smartphone', 'chargeur', 'casque', 'accessoire'] as Category[]) {
      base[cat] = products.filter(p => p.category === cat).length
    }
    return base
  }, [])

  return (
    <section id="products" style={{ padding: '5rem 0' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <p style={{ fontSize: '0.8rem', color: 'var(--accent-violet)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
          Catalogue
        </p>
        <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}>
          Nos produits disponibles
        </h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem' }}>
          Tous les produits sont authentiques avec garantie constructeur.
        </p>
      </motion.div>

      <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />

      <motion.div
        key={activeCategory}
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
          gap: '1.5rem',
        }}
      >
        {filtered.map((product) => (
          <motion.div key={product.id} variants={item}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Aucun produit dans cette catégorie.
        </div>
      )}
    </section>
  )
}
