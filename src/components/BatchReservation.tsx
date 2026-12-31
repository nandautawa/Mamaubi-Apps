import { useState, type FormEvent } from 'react'
import { Check, Clock, MapPin, Phone } from 'lucide-react'
import { PICKUP_SLOTS } from '../data/menu'

export function BatchReservation() {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState(2)
  const [slot, setSlot] = useState(PICKUP_SLOTS[1])
  const [note, setNote] = useState('')
  const [confirmed, setConfirmed] = useState<{
    code: string
    name: string
    quantity: number
    slot: string
  } | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const code = `MU-${Math.floor(100 + Math.random() * 900)}`
    setConfirmed({
      code,
      name: name.trim(),
      quantity,
      slot,
    })
  }

  return (
    <section
      id="visit"
      className="border-t border-[var(--color-hairline)] bg-[var(--color-surface)] py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-5">
          <p className="text-sm font-semibold text-[var(--color-plum)]">
            Kunjungi Mamaubi
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--color-plum)] md:text-5xl">
            Pesan hangat sebelum kehabisan.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Churros ubi dan bola ubi kami selalu dibuat fresh per batch. Mampir
            langsung ke toko atau pesan slot ambil agar langsung dapat yang baru
            matang.
          </p>

          <dl className="mt-8 space-y-5 border-t border-[var(--color-hairline)] pt-7 text-[15px]">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-plum)]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-semibold text-[var(--color-plum)]">Lokasi</dt>
                <dd className="text-[var(--color-ink-muted)]">
                  Perumahan Bekasi Timur Regency 7, Bromelia Blok B7 No. 7, Kab. Bekasi
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-plum)]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-semibold text-[var(--color-plum)]">Jam Buka</dt>
                <dd className="tabular-nums text-[var(--color-ink-muted)]">
                  <span className="block">Senin – Kamis: 09:00 – 20:00 WIB</span>
                  <span className="block">Jum&apos;at: Libur</span>
                  <span className="block">Sabtu – Minggu: 09:00 – 20:00 WIB</span>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Phone
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-plum)]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-semibold text-[var(--color-plum)]">WhatsApp</dt>
                <dd className="tabular-nums text-[var(--color-ink-muted)]">
                  0812-6121-9794
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <svg
                viewBox="0 0 24 24"
                className="mt-0.5 h-5 w-5 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8.5 7.5C8.5 5.29 10.07 3.5 12 3.5C13.93 3.5 15.5 5.29 15.5 7.5"
                  stroke="#EE4D2D"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M4.2 7.5H19.8L18.9 19.6C18.82 20.67 17.93 21.5 16.86 21.5H7.14C6.07 21.5 5.18 20.67 5.1 19.6L4.2 7.5Z"
                  fill="#EE4D2D"
                />
                <path
                  d="M14.3 12.15C13.85 11.72 13.1 11.45 12.15 11.45C10.95 11.45 10.1 12.02 10.1 12.9C10.1 13.78 10.85 14.16 12.1 14.42C13.25 14.66 13.8 14.95 13.8 15.65C13.8 16.38 13.08 16.82 12 16.82C11.02 16.82 10.22 16.46 9.65 15.88"
                  stroke="#FFFFFF"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <dt className="font-semibold text-[var(--color-plum)]">Pesan di Shopee</dt>
                <dd className="mt-1">
                  <a
                    href="https://shopee.co.id/CHURROS-UBI-FROZEN-MAMAUBI-GLUTEN-FREE-i.48391586.45866235621?is_from_login=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#EE4D2D] px-4 py-1.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#d73d1f]"
                  >
                    <span>Shopee · Churros Ubi Frozen</span>
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm md:col-span-7 md:p-8">
          {confirmed ? (
            <div className="py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-plum)]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold text-[var(--color-plum)]">
                Pesanan dicatat untuk {confirmed.name}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                Kami sisihkan{' '}
                <span className="tabular-nums font-semibold text-[var(--color-plum)]">
                  {confirmed.quantity}
                </span>{' '}
                box hangat pada jadwal{' '}
                <span className="font-medium text-[var(--color-plum)]">
                  {confirmed.slot}
                </span>
                .
              </p>
              <p className="mt-4 tabular-nums font-mono text-sm font-medium text-[var(--color-plum)]">
                Kode ambil: {confirmed.code} · Bayar di toko
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null)
                  setName('')
                  setNote('')
                }}
                className="mt-7 inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-plum)] px-5 py-2 text-sm font-medium text-[var(--color-plum)] transition-colors hover:bg-[var(--color-surface)]"
              >
                Pesan batch lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--color-plum)]">
                  Simpan batch hangat untuk ambil di toko
                </h3>
                <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                  Tanpa DP — cukup pilih jam pengambilan yang kamu mau.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reserve-name"
                    className="block text-sm font-medium text-[var(--color-plum)]"
                  >
                    Nama kamu
                  </label>
                  <input
                    id="reserve-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Rina"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reserve-qty"
                    className="block text-sm font-medium text-[var(--color-plum)]"
                  >
                    Jumlah porsi / box
                  </label>
                  <input
                    id="reserve-qty"
                    type="number"
                    min={1}
                    max={30}
                    required
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Math.min(30, Number(e.target.value) || 1)))
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm tabular-nums text-[var(--color-ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reserve-slot"
                  className="block text-sm font-medium text-[var(--color-plum)]"
                >
                  Pilih jam ambil
                </label>
                <select
                  id="reserve-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)]"
                >
                  {PICKUP_SLOTS.map((timeSlot) => (
                    <option key={timeSlot} value={timeSlot}>
                      {timeSlot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reserve-note"
                  className="block text-sm font-medium text-[var(--color-plum)]"
                >
                  Catatan menu (opsional)
                </label>
                <input
                  id="reserve-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="cth. 1 Churros Ungu, 1 Bola Ubi Mix..."
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--color-plum)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-plum-soft)] sm:w-auto"
              >
                Simpan Pesanan
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
