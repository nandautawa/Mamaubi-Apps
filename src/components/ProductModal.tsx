import { useEffect, useState } from 'react'
import { X, Check } from 'lucide-react'
import { formatPrice, type MenuItem } from '../data/menu'

interface ProductModalProps {
  item: MenuItem | null
  onClose: () => void
  onAdd: (item: MenuItem, optionId: string, optionLabel: string, unitPrice: number) => void
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[var(--color-ink-muted)]">{label}</span>
      <div className="flex items-center gap-1.5" aria-label={`${label}: ${value} dari 5`}>
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`h-2 w-5 rounded-sm transition-colors ${
              step <= value ? 'bg-[var(--color-amber)]' : 'bg-[var(--color-hairline)]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function ProductModal({ item, onClose, onAdd }: ProductModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string>('')

  useEffect(() => {
    if (item) {
      setSelectedOptionId(item.options[0]?.id ?? '')
    }
  }, [item])

  useEffect(() => {
    if (!item) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [item, onClose])

  if (!item) return null

  const activeOption =
    item.options.find((opt) => opt.id === selectedOptionId) ?? item.options[0]
  const unitPrice = item.price + (activeOption?.priceDelta ?? 0)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241926]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-[900px] overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[var(--color-plum)] shadow-sm transition-colors hover:bg-white"
          aria-label="Tutup detail menu"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] w-full bg-[var(--color-surface)] md:aspect-auto md:h-full">
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
          <div>
            <p className="text-xs font-medium text-[var(--color-ink-muted)]">
              {item.categoryLabel} · {item.weight}
              {item.tag ? ` · ${item.tag}` : ''}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-plum)]"
            >
              {item.name}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {item.description}
            </p>

            <div className="mt-5 space-y-2.5 border-y border-[var(--color-hairline)] py-4">
              <Meter label="Manis Alami" value={item.sweetness} />
              <Meter label="Lembut" value={item.creaminess} />
              <Meter label="Renyah" value={item.crunch} />
            </div>

            <fieldset className="mt-5">
              <legend className="text-sm font-semibold text-[var(--color-plum)]">
                Pilih varian atau saus
              </legend>
              <div className="mt-3 grid gap-2">
                {item.options.map((option) => {
                  const selected = option.id === activeOption?.id
                  const priceLabel =
                    option.priceDelta === 0
                      ? 'Termasuk'
                      : option.priceDelta > 0
                        ? `+${formatPrice(option.priceDelta)}`
                        : `-${formatPrice(Math.abs(option.priceDelta))}`
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${
                        selected
                          ? 'border-[var(--color-plum)] bg-[var(--color-surface)] font-medium text-[var(--color-plum)]'
                          : 'border-[var(--color-hairline)] bg-white text-[var(--color-ink)] hover:border-[var(--color-plum)]/40'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {selected && (
                          <Check className="h-4 w-4 text-[var(--color-plum)]" aria-hidden="true" />
                        )}
                        <span>{option.label}</span>
                      </span>
                      <span className="tabular-nums text-xs text-[var(--color-ink-muted)]">
                        {priceLabel}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-xs text-[var(--color-ink-muted)]">Total harga</p>
              <p className="tabular-nums font-display text-2xl font-bold text-[var(--color-plum)]">
                {formatPrice(unitPrice)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onAdd(item, activeOption.id, activeOption.label, unitPrice)
                onClose()
              }}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-[var(--color-amber)] px-6 py-3 text-sm font-semibold text-[#241926] transition-colors duration-150 hover:bg-[#e5a012]"
            >
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
