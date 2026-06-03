export type Category = 'smartphone' | 'chargeur' | 'casque' | 'accessoire'

export type Product = {
  id: string
  name: string
  brand: string
  category: Category
  price: number
  originalPrice?: number
  image: string
  description: string
  badge?: 'Nouveau' | 'Promo' | 'Populaire'
  specs: string[]
  inStock: boolean
}

export type CartItem = {
  product: Product
  quantity: number
}
