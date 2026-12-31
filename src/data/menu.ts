import heroMixImg from '../assets/images/mamaubi_hero_churros_mix_1798678285731.jpg'
import churrosCilembuImg from '../assets/images/mamaubi_churros_cilembu_1798678287452.jpg'
import churrosUnguImg from '../assets/images/mamaubi_churros_ungu_1798678286989.jpg'
import ubiCilembuImg from '../assets/images/mamaubi_ubi_cilembu_fresh_1798678288098.jpg'
import ubiUnguImg from '../assets/images/mamaubi_ubi_ungu_fresh_1798678288540.jpg'
import mixBoxImg from '../assets/images/mamaubi_mix_box_story_1798678288659.jpg'
import shopOvenImg from '../assets/images/mamaubi_dapur_kampung_1798678906715.jpg'

const bolaUbiImg = '/assets/aistudio/Golden_and_Purple_Hollow_Sweet_Potato_Balls_c882af77.png'

export type MenuCategory = 'all' | 'churros' | 'bola' | 'ubi'

export interface ProductOption {
  id: string
  label: string
  priceDelta: number
}

export interface MenuItem {
  id: string
  name: string
  category: Exclude<MenuCategory, 'all'>
  categoryLabel: string
  shortNote: string
  description: string
  price: number
  weight: string
  sweetness: number
  creaminess: number
  crunch: number
  image: string
  imageAlt: string
  tag?: string
  options: ProductOption[]
}

export interface FlavorMood {
  id: string
  label: string
  headline: string
  story: string
  recommendedId: string
  pairingTip: string
  temperature: string
  textureNote: string
}

export const HERO_MEDIA = {
  src: heroMixImg,
  alt: 'Churros Ubi Cilembu kuning dan Churros Ubi Ungu renyah di atas piring putih dengan saus cokelat dan susu vanilla',
}

export const SHOP_MEDIA = {
  src: shopOvenImg,
  alt: 'Suasana dapur tradisional kampung yang bersih dan asri dengan panggangan ubi hangat, keranjang ubi kuning dan ungu, madu, kopi hitam, serta pot-pot tanaman di jendela',
}

export const CRAFT_FACTS = [
  { label: 'Bahan Utama', value: '100% Ubi', detail: 'Ubi Cilembu & Ubi Ungu asli' },
  { label: 'Gula Tambahan', value: 'Alami', detail: 'Manis madu dari ubinya' },
  { label: 'Tekstur', value: 'Renyah', detail: 'Garing di luar, lembut di dalam' },
  { label: 'Sajian', value: 'Fresh', detail: 'Selalu dibuat hangat setiap hari' },
]

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Semua Menu' },
  { id: 'churros', label: 'Churros Ubi' },
  { id: 'bola', label: 'Bola Ubi' },
  { id: 'ubi', label: 'Ubi Asli' },
]

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'churros-cilembu',
    name: 'Churros Ubi Cilembu',
    category: 'churros',
    categoryLabel: 'Churros Ubi',
    shortNote: 'Renyah di Luar · Lembut di Dalam',
    description:
      'Menu andalan Mamaubi berbahan ubi cilembu asli tanpa gluten yang digoreng keemasan. Renyah di luar, empuk lembut di dalam, lengkap dengan taburan crumb cokelat dan saus cocolan manis gurih.',
    price: 18000,
    weight: '8 pcs',
    sweetness: 4,
    creaminess: 4,
    crunch: 5,
    image: churrosCilembuImg,
    imageAlt: 'Churros Ubi Cilembu kuning keemasan dengan taburan crumb cokelat dan saus cokelat',
    tag: 'Andalan',
    options: [
      { id: 'cokelat-crumb', label: 'Saus Cokelat + Crumb', priceDelta: 0 },
      { id: 'cinnamon-sugar', label: 'Gula Kayu Manis', priceDelta: 0 },
      { id: 'susu-keju', label: 'Saus Susu & Keju', priceDelta: 3000 },
    ],
  },
  {
    id: 'churros-ungu',
    name: 'Churros Ubi Ungu',
    category: 'churros',
    categoryLabel: 'Churros Ubi',
    shortNote: 'Warna Alami · Harum Ubi Ungu',
    description:
      'Churros berwarna ungu cantik langsung dari ubi ungu pilihan tanpa pewarna buatan. Garing di setiap gigitan, lembut hangat di tengah, nikmat dicocol saus susu vanilla lembut.',
    price: 19000,
    weight: '8 pcs',
    sweetness: 4,
    creaminess: 5,
    crunch: 5,
    image: churrosUnguImg,
    imageAlt: 'Churros Ubi Ungu renyah bertabur gula halus dengan saus susu vanilla',
    tag: 'Favorit',
    options: [
      { id: 'susu-vanilla', label: 'Saus Susu Vanilla', priceDelta: 0 },
      { id: 'cokelat-lumer', label: 'Saus Cokelat Lumer', priceDelta: 2000 },
      { id: 'tiramisu-glaze', label: 'Glaze Susu + Oreo', priceDelta: 3000 },
    ],
  },
  {
    id: 'bola-ubi-kopong',
    name: 'Bola Ubi Kopong',
    category: 'bola',
    categoryLabel: 'Bola Ubi',
    shortNote: 'Kuning & Ungu · Kopong Kriuk',
    description:
      'Bola ubi kopong hangat kombinasi ubi kuning dan ubi ungu yang ringan, renyah, dan bikin nagih. Pas banget untuk teman ngemil sore bersama keluarga atau teman.',
    price: 15000,
    weight: '10 pcs',
    sweetness: 3,
    creaminess: 3,
    crunch: 5,
    image: bolaUbiImg,
    imageAlt: 'Bola Ubi Kopong kuning dan ungu renyah di dalam keranjang bambu beralas kertas',
    tag: 'Best Seller',
    options: [
      { id: 'mix-warna', label: 'Mix Kuning & Ungu', priceDelta: 0 },
      { id: 'full-kuning', label: 'Full Ubi Kuning', priceDelta: 0 },
      { id: 'full-ungu', label: 'Full Ubi Ungu', priceDelta: 0 },
    ],
  },
  {
    id: 'ubi-cilembu-madu',
    name: 'Ubi Cilembu Madu',
    category: 'ubi',
    categoryLabel: 'Ubi Asli',
    shortNote: 'Panggang Hangat · Manis Madu Alami',
    description:
      'Ubi Cilembu pilihan yang dipanggang perlahan sampai keluar madu alaminya. Tanpa gula tambahan, harum, lembut, dan menyehatkan untuk dinikmati hangat kapan saja.',
    price: 20000,
    weight: '500 g',
    sweetness: 5,
    creaminess: 5,
    crunch: 1,
    image: ubiCilembuImg,
    imageAlt: 'Ubi Cilembu panggang segar yang dibelah dengan madu alami berkilau di piring putih',
    options: [
      { id: 'hangat-original', label: 'Panggang Original', priceDelta: 0 },
      { id: 'butter-asin', label: 'Tambah Butter Gurih', priceDelta: 4000 },
      { id: 'kemasan-box', label: 'Box Oleh-oleh (1 kg)', priceDelta: 18000 },
    ],
  },
  {
    id: 'ubi-ungu-panggang',
    name: 'Ubi Ungu Panggang',
    category: 'ubi',
    categoryLabel: 'Ubi Asli',
    shortNote: 'Puleng Alami · Kaya Antioksidan',
    description:
      'Ubi ungu segar yang dipanggang matang sempurna dengan tekstur pulen lembut dan rasa manis ringan yang menenangkan. Pilihan camilan sehat alami untuk seluruh keluarga.',
    price: 18000,
    weight: '500 g',
    sweetness: 3,
    creaminess: 5,
    crunch: 1,
    image: ubiUnguImg,
    imageAlt: 'Ubi Ungu panggang segar mengepul hangat dengan potongan ubi ungu segar di piring putih',
    options: [
      { id: 'original-pulen', label: 'Original Pulen', priceDelta: 0 },
      { id: 'madu-wijen', label: 'Siram Madu & Wijen', priceDelta: 3000 },
      { id: 'kemasan-box', label: 'Box Oleh-oleh (1 kg)', priceDelta: 16000 },
    ],
  },
  {
    id: 'paket-mix-mamaubi',
    name: 'Paket Mix Mamaubi',
    category: 'churros',
    categoryLabel: 'Paket Sharing',
    shortNote: 'Churros + Bola Ubi · 2 Saus',
    description:
      'Sulit memilih satu? Cicipi sekaligus Churros Ubi Cilembu, Churros Ubi Ungu, dan Bola Ubi Kopong hangat dalam satu box putih rapi lengkap dengan saus cokelat dan susu vanilla.',
    price: 38000,
    weight: '1 box',
    sweetness: 4,
    creaminess: 4,
    crunch: 5,
    image: mixBoxImg,
    imageAlt: 'Box putih berisi campuran Churros Ubi Cilembu, Churros Ubi Ungu, dan Bola Ubi Kopong dengan dua saus',
    tag: 'Cocok Rame-rame',
    options: [
      { id: 'paket-regular', label: 'Regular Box (2 saus)', priceDelta: 0 },
      { id: 'paket-family', label: 'Family Box (Porsi 2x)', priceDelta: 30000 },
      { id: 'tambah-saus', label: 'Ekstra 2 Cup Saus', priceDelta: 6000 },
    ],
  },
]

export const FLAVOR_MOODS: FlavorMood[] = [
  {
    id: 'renyah',
    label: 'Pengen yang Renyah',
    headline: 'Renyah di luar, lembut di dalam.',
    story:
      'Churros Ubi Cilembu adalah jagoan buat kamu yang suka suara kriuk saat digigit lalu langsung ketemu lembutnya ubi manis alami di bagian dalam.',
    recommendedId: 'churros-cilembu',
    pairingTip: 'Paling mantap dicocol saus cokelat hangat selagi masih garing.',
    temperature: 'Disajikan hangat',
    textureNote: 'Kriuk bertekstur, tengah lembut',
  },
  {
    id: 'ungu',
    label: 'Tim Ubi Ungu',
    headline: 'Cantik alami, manisnya pas.',
    story:
      'Churros Ubi Ungu punya warna ungu asli yang segar dan aroma khas yang lembut. Ringan di lidah dan super cocok disantap bareng saus susu vanilla.',
    recommendedId: 'churros-ungu',
    pairingTip: 'Nikmati selagi hangat ditemani teh tawar atau kopi susu.',
    temperature: 'Disajikan hangat',
    textureNote: 'Renyah ringan, harum khas ungu',
  },
  {
    id: 'ngemil',
    label: 'Camilan Santai',
    headline: 'Bulat, kopong, susah berhenti.',
    story:
      'Bola Ubi Kopong kombinasi kuning dan ungu ini cocok buat teman kerja, nonton, atau kumpul bareng keluarga. Ringan tapi selalu bikin nagih.',
    recommendedId: 'bola-ubi-kopong',
    pairingTip: 'Pesan mix kuning & ungu biar dapat dua rasa sekaligus.',
    temperature: 'Digoreng fresh saat pesan',
    textureNote: 'Kopong garing, manis pas',
  },
  {
    id: 'sehat',
    label: 'Asli & Alami',
    headline: 'Manis madu langsung dari ubinya.',
    story:
      'Ubi Cilembu Madu dipanggang perlahan tanpa gula tambahan sampai sari madunya keluar sendiri. Pilihan paling simpel dan sehat untuk sehari-hari.',
    recommendedId: 'ubi-cilembu-madu',
    pairingTip: 'Belah hangat-hangat dan langsung santap pakai sendok.',
    temperature: 'Panggang hangat dari oven',
    textureNote: 'Lembut legit, madu alami',
  },
]

export const PICKUP_SLOTS = [
  '10:00 — Batch Pagi',
  '12:30 — Batch Siang',
  '15:00 — Teman Ngemil Sore',
  '17:00 — Batch Pulang Kerja',
  '19:00 — Batch Malam Terakhir',
]

export function formatPrice(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`
}
