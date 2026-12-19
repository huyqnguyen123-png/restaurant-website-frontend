// Photos shown in the gallery, colour-graded to one look and exported in
// two sizes: *-thumb.jpg (640px) for the grid, the full file (max 1600px)
// for the lightbox. width/height are the thumbnail's, used to reserve space
// so the grid does not jump while images load. Order = order in "All".
import type { GalleryCategory } from '../types/gallery'

export interface GalleryPhoto {
  src: string
  thumb: string
  category: GalleryCategory
  alt: { de: string; en: string }
  width: number
  height: number
}

const photo = (
  slug: string,
  category: GalleryCategory,
  de: string,
  en: string,
  width: number,
  height: number,
): GalleryPhoto => ({
  src: `/gallery/${slug}.jpg`,
  thumb: `/gallery/${slug}-thumb.jpg`,
  category,
  alt: { de, en },
  width,
  height,
})

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  photo('tartare', 'FOOD', 'Tatar mit Reischip', 'Tartare with rice cracker', 640, 640),
  photo('rolling-salmon', 'CHEFS', 'Sushi wird von Hand gerollt', 'Rolling sushi by hand', 640, 640),
  photo('shrimp-salad', 'FOOD', 'Garnelensalat in der Schale', 'Prawn salad in a bowl', 640, 640),
  photo('interior-blossom', 'RESTAURANT', 'Gastraum mit Kirschblütenbaum', 'Dining room with cherry blossom tree', 512, 640),
  photo('dry-ice-bowl', 'FOOD', 'Gericht auf Trockeneis', 'Dish served on dry ice', 640, 640),
  photo('berry-spritz', 'DRINKS', 'Fruchtiger Drink mit Minze', 'Fruity drink with mint', 512, 640),
  photo('pho', 'FOOD', 'Phở mit Rindfleisch', 'Phở with beef', 640, 640),
  photo('cucumber-prep', 'CHEFS', 'Gurken werden fein geschnitten', 'Finely slicing cucumber', 512, 640),
  photo('spicy-soup', 'FOOD', 'Suppe mit Gemüse und Tofu', 'Soup with vegetables and tofu', 640, 640),
  photo('terrace', 'RESTAURANT', 'Terrasse im Grünen', 'Terrace among the greenery', 512, 640),
  photo('sushi-boat', 'FOOD', 'Sushi-Boot', 'Sushi boat', 512, 640),
  photo('cheers-drinks', 'DRINKS', 'Erfrischende Drinks', 'Refreshing drinks', 512, 640),
  photo('sashimi-ice', 'FOOD', 'Sashimi auf Eis', 'Sashimi on ice', 512, 640),
  photo('avocado-fan', 'CHEFS', 'Avocado wird aufgefächert', 'Fanning out avocado', 512, 640),
  photo('flambe', 'FOOD', 'Flambiertes Gericht', 'Flambéed dish', 512, 640),
  photo('mural-room', 'RESTAURANT', 'Gastraum mit Wandbild', 'Dining room with wall mural', 512, 640),
  photo('dry-ice-chopsticks', 'FOOD', 'Häppchen auf Trockeneis', 'Bites on dry ice', 512, 640),
  photo('lime-cooler', 'DRINKS', 'Limetten-Drink', 'Lime drink', 512, 640),
  photo('dessert', 'FOOD', 'Dessert-Platte', 'Dessert platter', 512, 640),
  photo('salmon-cut', 'CHEFS', 'Lachs wird geschnitten', 'Slicing salmon', 512, 640),
  photo('sesame-bowl', 'FOOD', 'Bowl mit Sesamkruste', 'Bowl with sesame crust', 512, 640),
  photo('cat-mural', 'RESTAURANT', 'Wandbild mit Maneki-neko', 'Maneki-neko wall mural', 512, 640),
  photo('sesame-sprinkle', 'FOOD', 'Bowl mit Sesam', 'Bowl with sesame', 512, 640),
  photo('iced-coffee', 'DRINKS', 'Eiskaffee', 'Iced coffee', 512, 640),
  photo('bonsai-platter', 'FOOD', 'Große Sushi-Platte', 'Large sushi platter', 512, 640),
  photo('sushi-rice', 'CHEFS', 'Frischer Sushi-Reis', 'Fresh sushi rice', 512, 640),
  photo('shrimp-bowl', 'FOOD', 'Garnelen-Bowl von oben', 'Prawn bowl from above', 640, 536),
  photo('blossom-table', 'RESTAURANT', 'Tisch unter Kirschblüten', 'Table under cherry blossoms', 512, 640),
  photo('table-flatlay', 'FOOD', 'Gedeckter Tisch von oben', 'Set table from above', 512, 640),
  photo('gin-tonic', 'DRINKS', 'Gin Tonic', 'Gin and tonic', 512, 640),
  photo('roe-rolls', 'FOOD', 'Rollen mit Fischrogen', 'Rolls with fish roe', 512, 640),
  photo('nigiri-hands', 'CHEFS', 'Nigiri von Hand geformt', 'Shaping nigiri by hand', 512, 640),
  photo('served-dry-ice', 'FOOD', 'Serviert mit Trockeneis', 'Served with dry ice', 512, 640),
  photo('lanterns', 'RESTAURANT', 'Gastraum mit Laternen', 'Dining room with lanterns', 617, 640),
  photo('tempura', 'FOOD', 'Garnelen-Tempura', 'Prawn tempura', 512, 640),
  photo('rose-pour', 'DRINKS', 'Roséwein wird eingeschenkt', 'Pouring rosé wine', 512, 640),
  photo('nigiri-stand', 'FOOD', 'Lachs-Nigiri', 'Salmon nigiri', 512, 640),
  photo('torch', 'CHEFS', 'Sushi wird flambiert', 'Flame-searing sushi', 512, 640),
  photo('sashimi', 'FOOD', 'Sashimi-Auswahl', 'Sashimi selection', 512, 640),
  photo('entrance', 'RESTAURANT', 'Eingang des KIBI', 'The KIBI entrance', 512, 640),
  photo('chef-platter', 'CHEFS', 'Koch mit Sushi-Platte', 'Chef with a sushi platter', 512, 640),
  photo('cheers', 'RESTAURANT', 'Anstoßen am Tisch', 'Raising a glass at the table', 512, 640),
  photo('wok-toss', 'CHEFS', 'Wok über offener Flamme', 'Wok over an open flame', 512, 640),
]
