export interface CategoryTile {
  name: string
  image: string
  description: string
  presetFilters: { gender: string[]; category: string[] }
}

const createTile = (
  name: string,
  gender: 'mens' | 'womens',
  image: string,
  description: string
): CategoryTile => ({
  name,
  image,
  description,
  presetFilters: { gender: [gender], category: [name] },
})

export const womensCategories: CategoryTile[] = [
  createTile(
    'Dresses',
    'womens',
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    'Effortless silhouettes for day-to-night dressing.'
  ),
  createTile(
    'Outerwear',
    'womens',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    'Layer up with luxe textures and modern tailoring.'
  ),
  createTile(
    'Tops',
    'womens',
    'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=900&q=80',
    'Versatile separates built for mixing and matching.'
  ),
  createTile(
    'Accessories',
    'womens',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    'Finish every outfit with sculptural accents.'
  ),
]

export const mensCategories: CategoryTile[] = [
  createTile(
    'Outerwear',
    'mens',
    'https://images.unsplash.com/photo-1472417583565-62e7bdeda490?auto=format&fit=crop&w=900&q=80',
    'Engineered warmth with metropolitan edge.'
  ),
  createTile(
    'Sweaters',
    'mens',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    'Layerable knits crafted for modern life.'
  ),
  createTile(
    'Tops',
    'mens',
    'https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80',
    'Everyday staples updated with premium materials.'
  ),
  createTile(
    'Accessories',
    'mens',
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    'Complete the look with refined essentials.'
  ),
]


