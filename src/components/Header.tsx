import { ShoppingBag } from 'lucide-react'

interface HeaderProps {
  bagCount: number
  onOpenBag: () => void
}

export function Header({ bagCount, onOpenBag }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Logo mark with wordmark beside it in original brand colors */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          aria-label="Mamaubi home"
        >
          <img
            src="/assets/aistudio/mamaubi_mascot_mark.png"
            alt="Mamaubi chef mascot logo"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="font-display text-[1.7rem] font-bold leading-none tracking-tight">
            <span className="text-[#F7B01D]">mama</span>
            <span className="text-[#7E1A82]">ubi</span>
          </span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium text-[var(--color-ink-muted)] md:flex"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[var(--color-plum)] hover:underline"
          >
            Menu
          </a>
          <a
            href="#flavors"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[var(--color-plum)] hover:underline"
          >
            Pilih Rasa
          </a>
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[var(--color-plum)] hover:underline"
          >
            Tentang
          </a>
          <a
            href="#visit"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-[var(--color-plum)] hover:underline"
          >
            Kunjungi
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={onOpenBag}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--color-plum)] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[var(--color-plum-soft)] active:scale-[0.98]"
          aria-label={`Buka keranjang, ${bagCount} item`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">Keranjang{bagCount > 0 ? ` (${bagCount})` : ''}</span>
        </button>
      </div>
    </header>
  )
}
