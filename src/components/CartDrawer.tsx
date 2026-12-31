import { useEffect, useState, type FormEvent } from 'react'
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice, PICKUP_SLOTS } from '../data/menu'

export interface BagLineItem {
  key: string
  itemId: string
  name: string
  optionLabel: string
  unitPrice: number
  quantity: number
  image: string
  imageAlt: string
}

interface CartDrawerProps {
  open: boolean
  items: BagLineItem[]
  onClose: () => void
  onUpdateQty: (key: string, delta: number) => void
  onRemove: (key: string) => void
  onClear: () => void
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'cod'>('pickup')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[1])
  const [receipt, setReceipt] = useState<{
    orderNumber: string
    total: number
    name: string
    mode: 'pickup' | 'cod'
    detail: string
  } | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const subtotal = items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
  const deliveryFee = fulfillment === 'cod' && subtotal > 0 && subtotal < 50000 ? 10000 : 0
  const total = subtotal + deliveryFee

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault()
    if (!customerName.trim() || !phone.trim()) return
    const orderNumber = `MU-${Math.floor(1000 + Math.random() * 9000)}`
    setReceipt({
      orderNumber,
      total,
      name: customerName.trim(),
      mode: fulfillment,
      detail: fulfillment === 'pickup' ? pickupSlot : address.trim() || 'Kurir lokal',
    })
    onClear()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#241926]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang belanja"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-hairline)] px-6 py-4">
          <h2 className="font-display text-xl font-bold text-[var(--color-plum)]">
            Keranjang Mamaubi
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-plum)] transition-colors hover:bg-[var(--color-surface)]"
            aria-label="Tutup keranjang"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {receipt ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-plum)]">
                <Check className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[var(--color-plum)]">
                Pesanan #{receipt.orderNumber} diterima
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Terima kasih, {receipt.name}! Camilan ubi hangatmu segera kami siapkan untuk{' '}
                {receipt.mode === 'pickup' ? 'ambil di toko' : 'pesan antar'}.
              </p>
              <div className="mt-6 rounded-xl bg-[var(--color-surface)] p-4 text-left text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-[var(--color-ink-muted)]">
                    {receipt.mode === 'pickup' ? 'Jadwal ambil' : 'Alamat antar'}
                  </span>
                  <span className="font-medium text-[var(--color-plum)]">{receipt.detail}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[var(--color-hairline)] pt-2">
                  <span className="text-[var(--color-ink-muted)]">Total bayar</span>
                  <span className="tabular-nums font-bold text-[var(--color-plum)]">
                    {formatPrice(receipt.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null)
                  onClose()
                }}
                className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-plum)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-plum-soft)]"
              >
                Kembali ke Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-plum)]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-[var(--color-plum)]">
                Keranjang masih kosong
              </p>
              <p className="mt-1.5 max-w-[26ch] text-sm text-[var(--color-ink-muted)]">
                Tambahkan Churros Ubi, Bola Ubi Kopong, atau Ubi Cilembu hangat favoritmu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[44px] rounded-full bg-[var(--color-plum)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--color-plum-soft)]"
              >
                Lihat Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[var(--color-hairline)]">
                {items.map((line) => (
                  <li key={line.key} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-surface)]">
                      <img
                        src={line.image}
                        alt={line.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base font-bold text-[var(--color-plum)]">
                            {line.name}
                          </h3>
                          <p className="truncate text-xs text-[var(--color-ink-muted)]">
                            {line.optionLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(line.key)}
                          className="p-1 text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-plum)]"
                          aria-label={`Hapus ${line.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--color-hairline)] bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(line.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-plum)] hover:bg-[var(--color-surface)]"
                            aria-label={`Kurangi jumlah ${line.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center tabular-nums text-xs font-semibold">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(line.key, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-plum)] hover:bg-[var(--color-surface)]"
                            aria-label={`Tambah jumlah ${line.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="tabular-nums text-sm font-semibold text-[var(--color-plum)]">
                          {formatPrice(line.unitPrice * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <form
                id="bag-checkout-form"
                onSubmit={handlePlaceOrder}
                className="space-y-4 border-t border-[var(--color-hairline)] pt-5"
              >
                <div className="grid grid-cols-2 gap-1 rounded-xl bg-[var(--color-surface)] p-1">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                      fulfillment === 'pickup'
                        ? 'bg-white text-[var(--color-plum)] shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-plum)]'
                    }`}
                  >
                    Ambil di Toko
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('cod')}
                    className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                      fulfillment === 'cod'
                        ? 'bg-white text-[var(--color-plum)] shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-plum)]'
                    }`}
                  >
                    Pesan Antar (COD)
                  </button>
                </div>

                {fulfillment === 'cod' && (
                  <p className="text-xs text-[var(--color-ink-muted)]">
                    Bayar di tempat saat pesanan tiba. Gratis ongkir untuk pembelian minimal Rp 50.000.
                  </p>
                )}

                <div className="grid gap-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="min-h-[42px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Nomor WhatsApp"
                    className="min-h-[42px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                  />
                  {fulfillment === 'pickup' ? (
                    <select
                      value={pickupSlot}
                      onChange={(e) => setPickupSlot(e.target.value)}
                      className="min-h-[42px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)]"
                    >
                      {PICKUP_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Alamat lengkap pengiriman"
                      className="min-h-[42px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                    />
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        {!receipt && items.length > 0 && (
          <div className="border-t border-[var(--color-hairline)] bg-white px-6 py-4">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[var(--color-ink-muted)]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {fulfillment === 'cod' && (
                <div className="flex justify-between text-[var(--color-ink-muted)]">
                  <span>Ongkir lokal</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Gratis' : formatPrice(deliveryFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-1.5 text-base font-bold text-[var(--color-plum)]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="bag-checkout-form"
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--color-amber)] px-6 py-3 text-sm font-semibold text-[#241926] transition-colors hover:bg-[#e5a012]"
            >
              {fulfillment === 'pickup' ? 'Konfirmasi Pesanan' : 'Pesan Antar Sekarang'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
