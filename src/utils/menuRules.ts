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
    .map((item) => ({ ...item, category: displayCategory(item.category) }))
}
