import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  FLAVOR_MOODS,
  MENU_ITEMS,
  formatPrice,
  type MenuItem,
} from '../data/menu'

interface MoodPickerProps {
  onQuickAdd: (item: MenuItem) => void
  onOpenDetail: (item: MenuItem) => void
}

export function MoodPicker({ onQuickAdd, onOpenDetail }: MoodPickerProps) {
  const [moodId, setMoodId] = useState(FLAVOR_MOODS[0].id)
  const mood = FLAVOR_MOODS.find((m) => m.id === moodId) ?? FLAVOR_MOODS[0]
  const recommended =
    MENU_ITEMS.find((item) => item.id === mood.recommendedId) ?? MENU_ITEMS[0]

  return (
    <section
      id="flavors"
      className="bg-[var(--color-plum)] py-20 text-white md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#ffd166]">
              Pilih Sesuai Selera
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
              Lagi pengen ngemil yang seperti apa?
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilihan selera camilan ubi"
            className="flex flex-wrap gap-2"
          >
            {FLAVOR_MOODS.map((option) => {
              const active = option.id === mood.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMoodId(option.id)}
                  className={`min-h-[42px] rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[var(--color-amber)] text-[#241926]'
                      : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 overflow-hidden rounded-2xl bg-white p-5 text-[var(--color-ink)] shadow-lg sm:p-6 md:grid-cols-12 md:gap-10 md:p-8">
          <div className="flex min-w-0 flex-col justify-between gap-6 md:col-span-6 md:gap-8">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--color-plum)]">
                Teman hangat harianmu.
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--color-plum)] sm:text-3xl md:text-4xl">
                {mood.headline}
              </h3>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                {mood.story}
              </p>

              <div className="mt-6 border-t border-[var(--color-hairline)] pt-5">
                <p className="text-xs font-semibold text-[var(--color-amber-deep)]">
                  Saran penyajian
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink)]">
                  {mood.pairingTip}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-start gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onQuickAdd(recommended)}
                className="inline-flex min-h-[48px] w-full max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full bg-[var(--color-amber)] px-5 py-3 text-center text-sm font-semibold leading-snug text-[#241926] transition-colors duration-150 hover:bg-[#e5a012] sm:w-auto sm:flex-nowrap sm:px-6"
              >
                <span>Tambah {recommended.name}</span>
                <span className="tabular-nums whitespace-nowrap">· {formatPrice(recommended.price)}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenDetail(recommended)}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-plum)] underline underline-offset-4 transition-colors hover:text-[var(--color-amber-deep)]"
              >
                <span>Lihat pilihan saus</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="aspect-[4/3] w-full min-w-0 overflow-hidden rounded-xl bg-[var(--color-surface)] md:col-span-6 md:aspect-auto md:h-full">
            <img
              src={recommended.image}
              alt={recommended.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
