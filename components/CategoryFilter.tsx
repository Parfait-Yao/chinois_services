'use client'

import { motion } from 'framer-motion'
import { Smartphone, Zap, Headphones, Package } from 'lucide-react'
import { Category } from '@/types'

const categories: { id: Category | 'all'; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'Tout voir', icon: <Package size={16} /> },
  { id: 'smartphone', label: 'Smartphones', icon: <Smartphone size={16} /> },
  { id: 'chargeur', label: 'Chargeurs', icon: <Zap size={16} /> },
  { id: 'casque', label: 'Casques & Écouteurs', icon: <Headphones size={16} /> },
  { id: 'accessoire', label: 'Accessoires', icon: <Package size={16} /> },
]

interface Props {
  active: Category | 'all'
  onChange: (cat: Category | 'all') => void
  counts: Record<Category | 'all', number>
}

export default function CategoryFilter({ active, onChange, counts }: Props) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2.5rem' }}>
      {categories.map((cat) => {
        const isActive = active === cat.id
        return (
          <motion.button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '8px 18px', borderRadius: '999px', cursor: 'pointer',
              fontWeight: 500, fontSize: '0.875rem',
              transition: 'all 0.2s',
              border: isActive ? '1px solid var(--accent-violet)' : '1px solid var(--border)',
              background: isActive
                ? 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.1))'
                : 'var(--bg-card)',
              color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: isActive ? '0 0 16px rgba(108,99,255,0.25)' : 'none',
            }}
          >
            {cat.icon}
            {cat.label}
            <span style={{
              marginLeft: '4px', padding: '1px 7px', borderRadius: '999px',
              fontSize: '0.7rem', fontWeight: 700,
              background: isActive ? 'rgba(108,99,255,0.4)' : 'rgba(136,136,170,0.15)',
              color: isActive ? '#fff' : 'var(--text-muted)',
            }}>
              {counts[cat.id]}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
