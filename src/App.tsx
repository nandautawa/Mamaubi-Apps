import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import {
  CRAFT_FACTS,
  HERO_MEDIA,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SHOP_MEDIA,
  formatPrice,
  type MenuCategory,
  type MenuItem,
} from './data/menu'
import { Header } from './components/Header'
import { MoodPicker } from './components/MoodPicker'
import { BatchReservation } from './components/BatchReservation'
import { ProductModal } from './components/ProductModal'
import { CartDrawer, type BagLineItem } from './components/CartDrawer'

const STORAGE_KEY = 'mamaubi_bag_v2'

function loadBag(): BagLineItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function App() {
  const [category, setCategory] = useState<MenuCategory>('all')
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [bag, setBag] = useState<BagLineItem[]>(loadBag)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag))
    } catch {
      // Ignore storage quota errors
    }
  }, [bag])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const filteredItems = useMemo(
    () =>
      category === 'all'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === category),
    [category],
  )

  const bagCount = bag.reduce((sum, line) => sum + line.quantity, 0)

  const addToBag = (
    item: MenuItem,
    optionId: string,
    optionLabel: string,
    unitPrice: number,
  ) => {
    const key = `${item.id}:${optionId}`
    setBag((prev) => {
      const existing = prev.find((line) => line.key === key)
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          name: item.name,
          optionLabel,
          unitPrice,
          quantity: 1,
          image: item.image,
          imageAlt: item.imageAlt,
        },
      ]
    })
    setToast(`${item.name} ditambahkan ke keranjang`)
  }

  const quickAdd = (item: MenuItem) => {
    const first = item.options[0]
    addToBag(item, first.id, first.label, item.price + first.priceDelta)
  }

  const updateQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + delta } : line,
        )
        .filter((line) => line.quantity > 0),
    )
  }

  const removeLine = (key: string) => {
    setBag((prev) => prev.filter((line) => line.key !== key))
  }

  return (
    <div id="top" className="min-h-svh bg-white text-[var(--color-ink)]">
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-10 md:px-10 md:pb-16 md:pt-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-plum)]">
                  Spesialis Churros & Olahan Ubi
                </p>
                <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--color-plum)] sm:text-5xl xl:text-[3.35rem]">
                  <span className="block">Asli Ubinya, Asli Sehatnya.</span>
                  <span className="mt-1.5 block text-[var(--color-amber-deep)]">
                    Manisnya Asli, Sehatnya Alami.
                  </span>
                </h1>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[var(--color-ink-muted)] md:text-lg">
                  Camilan hangat dari Ubi Cilembu dan Ubi Ungu asli—mulai dari
                  Churros Ubi yang renyah di luar lembut di dalam, Bola Ubi
                  Kopong, sampai ubi panggang madu alami.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#menu"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-amber)] px-7 py-3 text-sm font-semibold text-[#241926] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#e5a012]"
                >
                  <span>Lihat Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#flavors"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-plum)] underline underline-offset-4 transition-colors hover:text-[var(--color-amber-deep)]"
                >
                  Pilih sesuai selera
                </a>
              </div>
            </div>

            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--color-surface)] lg:col-span-7 lg:aspect-auto lg:min-h-[450px]">
              <img
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Full-width 4-column craft bar below hero split */}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[var(--color-hairline)] py-6 md:mt-12 md:grid-cols-4 md:gap-8">
            {CRAFT_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[var(--color-plum)] md:text-3xl">
                  {fact.value}
                </dd>
                <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                  {fact.detail}
                </p>
              </div>
            ))}
          </dl>
        </section>

        {/* Featured Menu */}
        <section id="menu" className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--color-amber-deep)]">
                Menu Andalan Kami
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--color-plum)] md:text-5xl">
                Dibuat hangat setiap hari
              </h2>
            </div>

            {/* Interactive category filter control */}
            <div
              role="tablist"
              aria-label="Filter kategori menu"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[var(--color-surface)] p-1"
            >
              {MENU_CATEGORIES.map((tab) => {
                const active = tab.id === category
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[var(--color-plum)] text-white shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-plum)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-hairline)] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(126,26,130,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)] text-left"
                  aria-label={`Lihat detail ${item.name}`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                      {item.categoryLabel} · {item.shortNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="mt-1.5 block text-left"
                    >
                      <h3 className="font-display text-xl font-bold text-[var(--color-plum)] transition-colors group-hover:text-[var(--color-amber-deep)]">
                        {item.name}
                      </h3>
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-hairline)] pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="tabular-nums font-display text-lg font-bold text-[var(--color-plum)]">
                        {formatPrice(item.price)}
                      </span>
                      <span className="text-xs text-[var(--color-ink-muted)]">
                        {item.weight}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => quickAdd(item)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--color-amber)] px-4 py-1.5 text-xs font-semibold text-[#241926] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-plum)] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tambah</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Flavor Mood Picker */}
        <MoodPicker
          onQuickAdd={quickAdd}
          onOpenDetail={(item) => setSelectedProduct(item)}
        />

        {/* Our Story */}
        <section id="story" className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-surface)] lg:col-span-6 lg:aspect-auto lg:min-h-[400px]">
              <img
                src={SHOP_MEDIA.src}
                alt={SHOP_MEDIA.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-[var(--color-amber-deep)]">
                Tentang Mamaubi
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--color-plum)] md:text-5xl">
                Sederhana, alami, dan selalu bikin tenang.
              </h2>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
                Mamaubi lahir dari kecintaan kami pada ubi pilihan—terutama Ubi
                Cilembu yang manis bermadu dan Ubi Ungu yang pulen alami. Kami
                olah menjadi camilan modern seperti Churros Ubi dan Bola Ubi
                Kopong tanpa pewarna maupun perasa buatan.
              </p>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
                Sederhana bahan-bahannya, jujur rasanya, dan selalu hangat saat
                sampai di tanganmu—cocok jadi partner ngemil sehat untuk semua
                usia.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[var(--color-hairline)] pt-6">
                <div>
                  <p className="font-display text-2xl font-bold text-[var(--color-plum)]">
                    Asli
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                    Tanpa pewarna buatan
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[var(--color-plum)]">
                    2 Ubi
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                    Cilembu & Ubi Ungu
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[var(--color-plum)]">
                    Fresh
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                    Hangat setiap hari
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit & Batch Reservation */}
        <BatchReservation />
      </main>

      <footer className="border-t border-[var(--color-hairline)] bg-white py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-10">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/mamaubi_mascot_mark.png"
              alt="Logo Mamaubi"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <p className="font-display text-lg font-bold leading-none">
                <span className="text-[#F7B01D]">mama</span>
                <span className="text-[#7E1A82]">ubi</span>
              </p>
              <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                Asli Ubinya, Asli Sehatnya · Selasa – Minggu
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--color-ink-muted)]">
            <a href="#menu" className="hover:text-[var(--color-plum)]">
              Menu
            </a>
            <a href="#flavors" className="hover:text-[var(--color-plum)]">
              Pilih Rasa
            </a>
            <a href="#story" className="hover:text-[var(--color-plum)]">
              Tentang
            </a>
            <a href="#visit" className="hover:text-[var(--color-plum)]">
              Kunjungi
            </a>
            <span className="tabular-nums text-xs">© 2026 Mamaubi</span>
          </div>
        </div>
      </footer>

      <ProductModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToBag}
      />

      <CartDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeLine}
        onClear={() => setBag([])}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[var(--color-plum)] px-5 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  )
}
