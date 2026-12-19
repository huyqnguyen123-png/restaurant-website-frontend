// DRINKS exists only for the built-in photos; the backend uses the other four.
export type GalleryCategory = 'FOOD' | 'RESTAURANT' | 'CHEFS' | 'DRINKS' | 'EVENTS'

export interface GalleryImage {
  id: number
  imageUrl: string
  category: GalleryCategory
  displayOrder: number
}