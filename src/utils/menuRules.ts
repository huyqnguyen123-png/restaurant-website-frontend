import type { MenuItem } from '../types/menu'

// Categories shown under another name on the website (menu and order).
// "Curry & Grill" dishes are listed together with the wok dishes.
const CATEGORY_ALIASES: Record<string, string> = {
  'Curry & Grill': 'Wok',
}

// Not available for takeaway — hidden on the order page, but still shown
// on the normal menu (they can be ordered in the restaurant).
const DINE_IN_ONLY_CATEGORIES = ['Wine', 'Shot']
// English names exactly as in the menu (upper/lower case doesn't matter).
const DINE_IN_ONLY_ITEMS = ['Vietnamese Ca Phe', 'Green Tea', 'Jasmine Tea', 'Hot Ginger Tea']

// Dish photos in public/menu/, named after the menu code at the start of the
// English name ("C30 Salmon Crunchy (Big, 10 pcs)" -> c30.jpg). Every size of
// a dish (small/big) shares the same photo. Add a code here when its photo
// is added to the folder.
const MENU_PHOTO_CODES = new Set([
  'C30', 'C31', 'C32', 'C33', 'C34', 'C35',
  'U20', 'U21', 'U22', 'U23', 'U24', 'U25', 'U26', 'U27', 'U28', 'U29', 'U30',
])

function menuCode(item: MenuItem): string | null {
  const match = item.nameEn.trim().match(/^([A-Za-z]{1,2}\d{1,3})\b/)
  return match ? match[1].toUpperCase() : null
}

// An image set in the POS wins; otherwise use the photo for the dish's code.
export function withMenuPhoto(item: MenuItem): MenuItem {
  if (item.imageUrl) return item
  const code = menuCode(item)
  return code && MENU_PHOTO_CODES.has(code) ? { ...item, imageUrl: `/menu/${code.toLowerCase()}.jpg` } : item
}

export function displayCategory(category: string | null): string | null {
  if (!category) return category
  return CATEGORY_ALIASES[category] ?? category
}

export function isTakeawayAvailable(item: MenuItem): boolean {
  if (item.category && DINE_IN_ONLY_CATEGORIES.includes(item.category)) return false
  const name = item.nameEn.trim().toLowerCase()
  return !DINE_IN_ONLY_ITEMS.some((n) => n.toLowerCase() === name)
}

// Items as the website shows them: categories merged, and for the order
// page only what can be taken away.
export function prepareMenuItems(items: MenuItem[], forTakeaway: boolean): MenuItem[] {
  return items
    .filter((item) => !forTakeaway || isTakeawayAvailable(item))
    .map((item) => withMenuPhoto({ ...item, category: displayCategory(item.category) }))
}
