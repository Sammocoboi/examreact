import campaignImage from '../assets/noir-form/campaign.webp'
import arrivalsImage from '../assets/noir-form/arrivals.webp'
import archiveImage from '../assets/noir-form/archive.webp'
import jacketImage from '../assets/noir-form/column-jacket.webp'
import topImage from '../assets/noir-form/fold-top.webp'
import trouserImage from '../assets/noir-form/volume-trouser.webp'
import bootImage from '../assets/noir-form/tread-boot.webp'
import bagImage from '../assets/noir-form/arc-bag.webp'

export const categories = ['All pieces', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'] as const

type Category = Exclude<(typeof categories)[number], 'All pieces'>
export type CollectionFilter = (typeof categories)[number] | 'New arrivals'
export type CampaignAction = 'All pieces' | 'New arrivals' | 'Archive'

export interface Piece {
  id: string
  name: string
  category: Category
  image: string
  alt: string
  description: string
  isNew?: boolean
}

export const pieces: Piece[] = [
  {
    id: 'column-jacket',
    name: 'Column Jacket',
    category: 'Outerwear',
    image: jacketImage,
    alt: 'Black leather jacket with a pointed collar and central zip',
    description: 'Washed black leather with a squared hem, a sharp collar, and a clean center zip.',
    isNew: true,
  },
  {
    id: 'fold-top',
    name: 'Fold Top',
    category: 'Tops',
    image: topImage,
    alt: 'Black sleeveless top with an asymmetric drape',
    description: 'A high sleeveless neck and an asymmetric fold that falls across the body.',
    isNew: true,
  },
  {
    id: 'volume-trouser',
    name: 'Volume Trouser',
    category: 'Bottoms',
    image: trouserImage,
    alt: 'Black wide-leg trousers with a pleated waist',
    description: 'Deep pleats open from a high waist into a full, floor-length leg.',
  },
  {
    id: 'tread-boot',
    name: 'Tread Boot',
    category: 'Footwear',
    image: bootImage,
    alt: 'Black lace-up boot with a thick lug sole',
    description: 'A lace-up leather boot on a deep lug sole, finished with tonal stitching.',
  },
  {
    id: 'arc-bag',
    name: 'Arc Bag',
    category: 'Accessories',
    image: bagImage,
    alt: 'Black crossbody bag with an angular flap and wide strap',
    description: 'Grained leather folded into an asymmetric flap with a wide adjustable strap.',
    isNew: true,
  },
]

export const campaigns = [
  {
    title: 'Noir Form',
    subtitle: 'Fall / Winter 2026',
    label: 'Shop the collection',
    action: 'All pieces',
    image: campaignImage,
    alt: 'Model in a long black coat and wide trousers against a concrete wall',
  },
  {
    title: 'New arrivals',
    subtitle: 'Fall / Winter 2026',
    label: 'Explore the edit',
    action: 'New arrivals',
    image: arrivalsImage,
    alt: 'Sculptural black coats hanging on a steel rail',
  },
  {
    title: 'The archive',
    subtitle: 'Studies in silhouette',
    label: 'Discover the archive',
    action: 'Archive',
    image: archiveImage,
    alt: 'Model in a long black coat crossing a brutalist concrete passage',
  },
] as const

export const stories = {
  notes: {
    title: 'Collection notes',
    subtitle: 'Fall / Winter 2026',
    image: campaignImage,
    alt: campaigns[0].alt,
    text: 'Long coats, deep pleats, and wrapped layers give the season its shape. Washed leather catches the light against matte cloth and raw concrete.',
  },
  archive: {
    title: 'The archive',
    subtitle: 'Studies in silhouette',
    image: archiveImage,
    alt: campaigns[2].alt,
    text: 'A study of the coat in motion. The long hem, wide leg, and heavy sole change shape as the figure crosses into the light.',
  },
}
