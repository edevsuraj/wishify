import { BotanicalCorner, CONFETTI_BITS, NIGHT_STARS, TWINKLE_BITS } from '../../templates/parts.jsx'

/**
 * Miniature, CSS-only previews. Deliberately lightweight (no canvas, no
 * animation) so a page full of template cards stays fast.
 */
function Frame({ children, className = '', style }) {
  return (
    <div
      aria-hidden="true"
      className={`thumb-canvas relative aspect-[4/5] w-full overflow-hidden ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

function MiniRule({ className = '' }) {
  return <span className={`block h-px w-14 bg-current opacity-25 ${className}`} />
}

const TERRAZZO_MINI_CHIPS = [
  { left: 2, top: 4, width: 18, height: 9, rotate: 18, color: '#E8607A', shape: 'polygon(8% 0, 100% 16%, 84% 100%, 0 76%)' },
  { left: 23, top: 1, width: 12, height: 12, rotate: -22, color: '#2F8F8A', shape: 'polygon(18% 0, 100% 24%, 78% 100%, 0 70%)' },
  { left: 53, top: 3, width: 8, height: 7, rotate: 40, color: '#E1A53B', shape: 'polygon(20% 0, 100% 10%, 82% 100%, 0 78%)' },
  { left: 74, top: 2, width: 15, height: 8, rotate: -12, color: '#7C5CE0', shape: 'polygon(0 18%, 88% 0, 100% 78%, 14% 100%)' },
  { left: 3, top: 82, width: 13, height: 9, rotate: -16, color: '#315A8C', shape: 'polygon(10% 0, 100% 18%, 84% 100%, 0 72%)' },
  { left: 25, top: 91, width: 10, height: 6, rotate: 34, color: '#E1A53B', shape: 'polygon(0 12%, 100% 0, 88% 100%, 10% 84%)' },
  { left: 52, top: 93, width: 15, height: 7, rotate: -24, color: '#E8607A', shape: 'polygon(16% 0, 100% 22%, 84% 100%, 0 70%)' },
  { left: 78, top: 88, width: 14, height: 9, rotate: 16, color: '#8FAE7A', shape: 'polygon(8% 0, 100% 14%, 82% 100%, 0 78%)' },
  { left: 92, top: 46, width: 6, height: 9, rotate: -18, color: '#E8607A', shape: 'polygon(12% 0, 100% 18%, 84% 100%, 0 72%)' },
]

export default function TemplateThumb({ template, name = 'Aanya', heading = 'Happy Birthday' }) {
  const id = template?.id

  if (id === 'elegant-celebration') {
    return (
      <Frame className="bg-[#FBF5E8] text-[#3A2E1D]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 70% at 50% 0%, #FFFDF7, #F6EBD7)' }} />
        <div className="absolute inset-[6%] border border-[#B08D3F]/45" />
        <div className="absolute inset-[9%] border border-[#B08D3F]/15" />
        <div className="absolute left-[5%] top-[5%] h-8 w-8 border-l border-t border-[#B08D3F]/50" />
        <div className="absolute bottom-[5%] right-[5%] h-8 w-8 border-b border-r border-[#B08D3F]/50" />
        <div className="relative flex h-full flex-col items-center justify-center px-[16%] text-center">
          <span className="text-[7px] font-medium uppercase tracking-[0.28em] text-[#A9822F]">{heading}</span>
          <p className="mt-3 font-display font-semibold leading-none text-[#332818]" style={{ fontSize: 'clamp(1.35rem, 8.5cqw, 2rem)' }}>
            {name}
          </p>
          <div className="my-2.5 flex items-center gap-1 text-[#B08D3F]">
            <span className="h-px w-6 bg-current opacity-50" />
            <span className="text-[6px]">✦</span>
            <span className="h-px w-6 bg-current opacity-50" />
          </div>
          <p className="font-display text-[8px] italic text-[#6B5533]">Wishing you every joy</p>
          <div className="mt-3 space-y-1.5">
            <span className="mx-auto block h-px w-16 bg-[#3A2E1D]/15" />
            <span className="mx-auto block h-px w-12 bg-[#3A2E1D]/10" />
          </div>
          <p className="absolute bottom-[8%] text-[6px] uppercase tracking-[0.24em] text-[#A9822F]/80">With love</p>
        </div>
      </Frame>
    )
  }

  if (id === 'romantic-hearts') {
    return (
      <Frame className="text-[#FFF1F3]" style={{ background: 'radial-gradient(110% 80% at 50% 0%, #7A2749, #4A1730 55%, #33101F)' }}>
        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 40px 10px rgba(25,4,13,0.5)' }} />
        {[
          [12, 22, 8],
          [78, 18, 10],
          [68, 66, 7],
          [20, 72, 9],
          [88, 44, 5],
        ].map(([left, top, size], index) => (
          <span key={index} className="absolute text-[#F6A6B2]" style={{ left: `${left}%`, top: `${top}%`, opacity: 0.5 }}>
            <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor"><path d="M16 27.2C9.6 23.1 5 18.9 5 13.9 5 10.1 7.7 7.3 11 7.3c2 0 3.8 1 5 2.7 1.2-1.7 3-2.7 5-2.7 3.3 0 6 2.8 6 6.6 0 5-4.6 9.2-11 13.3Z" /></svg>
          </span>
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[12%] text-center">
          <span className="text-[6px] uppercase tracking-[0.3em] text-[#F0C4CE]/75">{heading}</span>
          <p className="mt-1 font-romantic leading-[1.1] text-[#FFE7EC]" style={{ fontSize: 'clamp(1.8rem, 10.5cqw, 2.6rem)' }}>
            {name}
          </p>
          <p className="font-display text-[8px] italic text-[#F7D9DF]/85">forever & always</p>
          <span className="my-3 h-px w-10 bg-[#F6A6B2]/50" />
          <div className="space-y-1.5 text-[#FBE3E8]/55">
            <span className="mx-auto block h-px w-20 bg-current" />
            <span className="mx-auto block h-px w-14 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'floral-garden') {
    return (
      <Frame className="bg-[#F1F5E8] text-[#2B3B2D]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 70% at 30% 10%, #FBFDF4, #E1EBD8)' }} />
        <BotanicalCorner className="absolute -left-[6%] -top-[5%] w-[42%] text-[#6E8A70] opacity-70" />
        <BotanicalCorner className="absolute -right-[6%] -top-[5%] w-[42%] -scale-x-100 text-[#6E8A70] opacity-70" />
        <BotanicalCorner className="absolute -bottom-[5%] -left-[6%] w-[36%] -scale-y-100 text-[#8FA98F] opacity-60" />
        <BotanicalCorner className="absolute -bottom-[5%] -right-[6%] w-[36%] -scale-100 text-[#8FA98F] opacity-60" />
        <div className="relative flex h-full flex-col items-center justify-center px-[18%] text-center">
          <span className="text-[6px] uppercase tracking-[0.28em] text-[#557A5C]">a note for</span>
          <p className="mt-1 font-display italic leading-tight text-[#26382B]" style={{ fontSize: 'clamp(1.3rem, 8cqw, 1.9rem)' }}>
            {name}
          </p>
          <span className="my-2 h-px w-8 bg-[#557A5C]/40" />
          <p className="font-display text-[8px] italic text-[#4C654E]">{heading}</p>
          <div className="mt-3 flex gap-1 text-[#7E9A83]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1 w-1 rounded-full bg-current opacity-60" />
            ))}
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'minimal-luxury') {
    return (
      <Frame className="bg-[#141210] text-[#F6F1E6]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 70% at 80% 0%, #2A241C, #121110)' }} />
        <div className="absolute left-[8%] top-[8%] h-5 w-5 border-l border-t border-[#C9A45C]/50" />
        <div className="absolute bottom-[8%] right-[8%] h-5 w-5 border-b border-r border-[#C9A45C]/50" />
        <div className="relative flex h-full flex-col justify-between px-[12%] py-[12%]">
          <div className="flex justify-between text-[6px] uppercase tracking-[0.25em] text-[#C9A45C]">
            <span>{heading}</span>
            <span className="text-[#8D806D]">01</span>
          </div>
          <div>
            <p className="text-[6px] uppercase tracking-[0.25em] text-[#8D806D]">a wish for</p>
            <p className="mt-2 font-sans font-light leading-[0.95] text-[#F8F3E8]" style={{ fontSize: 'clamp(1.5rem, 10cqw, 2.4rem)', letterSpacing: '-0.04em' }}>
              {name}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-px w-8 bg-[#C9A45C]/60" />
              <span className="h-1 w-1 rotate-45 border border-[#C9A45C]" />
            </div>
            <p className="mt-3 font-display text-[8px] italic text-[#C9A45C]">{heading}, beautifully.</p>
            <div className="mt-3 space-y-1.5 text-[#8D806D]/60">
              <span className="block h-px w-16 bg-current" />
              <span className="block h-px w-10 bg-current" />
            </div>
          </div>
          <p className="text-[6px] uppercase tracking-[0.22em] text-[#8D806D]">sent with care</p>
        </div>
      </Frame>
    )
  }

  if (id === 'golden-memories') {
    return (
      <Frame className="grain-overlay bg-[#2F2114] text-[#F8EBCD]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(100% 80% at 50% 0%, #6A4C2F, #241A10)' }} />
        <div className="absolute inset-y-0 left-0 w-[5%] bg-[#160F08]/60" />
        <div className="absolute inset-y-0 right-0 w-[5%] bg-[#160F08]/60" />
        {[14, 42, 70].map((top) => (
          <span key={top} className="absolute left-[1.4%] h-2 w-[2%] rounded-sm bg-[#D8B47A]/30" style={{ top: `${top}%` }} />
        ))}
        {[14, 42, 70].map((top) => (
          <span key={`r-${top}`} className="absolute right-[1.4%] h-2 w-[2%] rounded-sm bg-[#D8B47A]/30" style={{ top: `${top}%` }} />
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[16%] text-center">
          <span className="text-[6px] uppercase tracking-[0.26em] text-[#D8B47A]/80">a keepsake for</span>
          <span className="mt-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B47A]/50 font-display text-[11px] text-[#EBCF9B]">
            {name.slice(0, 1)}
          </span>
          <p className="mt-2 font-display leading-tight text-[#F8EBCD]" style={{ fontSize: 'clamp(1.2rem, 7.5cqw, 1.75rem)' }}>
            {name}
          </p>
          <p className="font-display text-[8px] italic text-[#D8B47A]">{heading}</p>
          <div className="mt-3 flex items-center gap-2 text-[#D8B47A]/60">
            <span className="h-px w-8 bg-current" />
            <span className="text-[5px]">✦</span>
            <span className="h-px w-8 bg-current" />
          </div>
          <span className="mt-3 font-script text-base text-[#F3DEB9]">from Aarav</span>
        </div>
      </Frame>
    )
  }

  if (id === 'magical-night-sky') {
    return (
      <Frame className="bg-[#0A1026] text-[#EEF1FF]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(100% 80% at 65% 0%, #25315F, #080D1F)' }} />
        {NIGHT_STARS.slice(0, 18).map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-[#FFF6D8]"
            style={{ top: `${star.top}%`, left: `${star.left}%`, width: star.size, height: star.size, opacity: star.opacity * 0.8 }}
          />
        ))}
        <span className="absolute right-[12%] top-[10%] h-6 w-6 rounded-full bg-[#F7EFCB] shadow-[0_0_18px_rgba(247,239,203,0.5)]" />
        <span className="absolute left-[10%] top-[24%] h-px w-16 rotate-[18deg] bg-gradient-to-r from-transparent via-[#FFF3C4] to-transparent opacity-60" />
        <div className="relative flex h-full flex-col items-center justify-center px-[14%] text-center">
          <span className="text-[6px] uppercase tracking-[0.26em] text-[#D8C98A]">{heading}</span>
          <p className="mt-2 font-display leading-tight text-[#F4EDD6]" style={{ fontSize: 'clamp(1.4rem, 8.5cqw, 2rem)', textShadow: '0 0 18px rgba(216,201,138,0.35)' }}>
            {name}
          </p>
          <p className="mt-1 font-display text-[8px] italic text-[#9AA7D8]">under the same sky</p>
          <div className="mt-3 space-y-1.5 text-[#DDE3F8]/40">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[18%] w-full text-[#060A18]">
          <path d="M0 60V32c30-16 60-14 90 2 32 16 68 12 110-6v32Z" fill="currentColor" />
        </svg>
      </Frame>
    )
  }

  if (id === 'colorful-confetti') {
    return (
      <Frame className="bg-[#FFF8F2] text-[#2B2020]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(80% 60% at 10% 0%, #FFE3E7, transparent 60%), radial-gradient(70% 60% at 95% 10%, #FFECCB, transparent 60%)' }} />
        {CONFETTI_BITS.slice(0, 12).map((bit, index) => (
          <span
            key={bit.id}
            className="absolute rounded-[1px]"
            style={{
              left: `${bit.left}%`,
              top: `${(index * 17) % 78}%`,
              width: bit.width * 0.7,
              height: bit.height * 0.7,
              background: bit.color,
              transform: `rotate(${bit.rotate}deg)`,
              opacity: 0.75,
            }}
          />
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[12%] text-center">
          <span className="rounded-full px-2 py-0.5 text-[5.5px] font-bold uppercase tracking-[0.16em] text-white" style={{ backgroundImage: 'linear-gradient(100deg,#D14A66,#E9A23B)' }}>
            🎉 {heading}
          </span>
          <p className="mt-2 font-sans font-extrabold leading-none tracking-tight text-[#D14A66]" style={{ fontSize: 'clamp(1.5rem, 9.5cqw, 2.2rem)' }}>
            {name}
          </p>
          <div className="mt-3 w-full rounded-lg border border-[#2B2020]/10 bg-white px-3 py-2 shadow-sm">
            <span className="mx-auto block h-px w-full bg-[#2B2020]/12" />
            <span className="mx-auto mt-1.5 block h-px w-3/4 bg-[#2B2020]/12" />
          </div>
          <span className="mt-2.5 text-[6px] uppercase tracking-[0.2em] text-[#A08A8A]">let’s celebrate</span>
        </div>
      </Frame>
    )
  }

  if (id === 'paper-card') {
    return (
      <Frame className="grain-overlay bg-[#E5D6BD] text-[#3B2E22]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(100% 80% at 30% 0%, #F4E9D5, #DCC9AA)' }} />
        <div className="absolute inset-[8%] rotate-[-1.5deg] bg-[#FDF8EC] shadow-[0_8px_18px_-8px_rgba(59,46,34,0.6)] ring-1 ring-[#3B2E22]/10">
          <span className="absolute -top-1.5 left-1/2 h-3 w-12 -translate-x-1/2 -rotate-3 bg-[#D9B79B]/85" />
          <div className="absolute inset-0 paper-lines opacity-40" />
          <div className="relative flex h-full flex-col justify-center px-[12%]">
            <p className="font-script text-[#8C5A3C]" style={{ fontSize: 'clamp(11px, 5.5cqw, 15px)' }}>Dear {name},</p>
            <p className="mt-1 font-script leading-tight text-[#3F3125]" style={{ fontSize: 'clamp(9px, 4.2cqw, 12px)' }}>
              Wishing you a day full of little joys and big smiles.
            </p>
            <p className="mt-3 text-right font-script text-[#7A4A31]" style={{ fontSize: 'clamp(11px, 5cqw, 14px)' }}>
              — Aarav
            </p>
            <span className="absolute bottom-[10%] right-[12%] text-[#B06A4A]/70">
              <svg viewBox="0 0 32 32" width="9" height="9" fill="currentColor"><path d="M16 27.2C9.6 23.1 5 18.9 5 13.9 5 10.1 7.7 7.3 11 7.3c2 0 3.8 1 5 2.7 1.2-1.7 3-2.7 5-2.7 3.3 0 6 2.8 6 6.6 0 5-4.6 9.2-11 13.3Z" /></svg>
            </span>
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'soft-pastel') {
    return (
      <Frame className="bg-[#FBF1F6] text-[#3E3044]">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(155deg, #FDF2F6, #F5EAF8 45%, #EAF3F0)' }} />
        <div className="absolute -left-6 -top-4 h-24 w-24 rounded-full bg-[#F6C6CC]/60 blur-2xl" />
        <div className="absolute -right-6 top-1/3 h-28 w-28 rounded-full bg-[#CDBCEC]/50 blur-2xl" />
        <div className="absolute -bottom-6 left-1/3 h-24 w-24 rounded-full bg-[#BFE0D6]/55 blur-2xl" />
        <div className="absolute inset-[7%] rounded-xl border border-white/70" />
        {TWINKLE_BITS.slice(0, 6).map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full border border-white/70 bg-white/40"
            style={{ top: `${star.top}%`, left: `${star.left}%`, width: 5 + star.size, height: 5 + star.size }}
          />
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[14%] text-center">
          <span className="text-[6px] uppercase tracking-[0.26em] text-[#8C6FB0]">a gentle wish</span>
          <p className="mt-1 font-display text-[8px] italic text-[#6C5578]">{heading}</p>
          <p className="mt-1 font-display font-medium leading-tight" style={{ fontSize: 'clamp(1.35rem, 8.5cqw, 2rem)' }}>
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(100deg, #6C5578, #A97C9E 48%, #7E9A83)' }}>
              {name}
            </span>
          </p>
          <div className="mt-3 flex items-center gap-1 text-[#B79BD8]">
            <span className="h-0.5 w-0.5 rounded-full bg-current" />
            <span className="h-0.5 w-0.5 rounded-full bg-current opacity-60" />
            <span className="h-0.5 w-0.5 rounded-full bg-current opacity-30" />
          </div>
          <div className="mt-3 space-y-1.5 text-[#5A4A60]/30">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-9 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'sunset-bloom') {
    return (
      <Frame className="text-[#5E2E1C]" style={{ background: 'linear-gradient(168deg, #FFF9F0 0%, #FBE3C8 45%, #F4C69D 72%, #E3A57C 100%)' }}>
        <div className="absolute left-1/2 top-[7%] h-[82%] w-[80%] -translate-x-1/2 rounded-t-[999px] border border-[#B45F3D]/25" />
        <div className="absolute left-1/2 top-[9.5%] h-[77%] w-[73%] -translate-x-1/2 rounded-t-[999px] border border-white/60" />
        <div className="absolute left-1/2 top-[26%] h-8 w-8 -translate-x-1/2 rounded-full bg-[#F7C978] shadow-[0_0_22px_6px_rgba(247,201,120,0.45)]" />
        <svg viewBox="0 0 800 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[22%] w-full text-[#B9653F]/55">
          <path d="M0 220v-46c84-34 168-38 250-8 82 30 162 32 246 2 80-28 158-30 234 2 24 10 48 18 70 22v34Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 120 160" aria-hidden="true" className="absolute -left-2 bottom-[16%] w-[22%] text-[#8F472C]/45" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M8 156C28 122 34 88 32 46" />
          <ellipse cx="27" cy="118" rx="13" ry="6" transform="rotate(-28 27 118)" />
          <ellipse cx="31" cy="88" rx="13" ry="6" transform="rotate(24 31 88)" />
          <ellipse cx="32" cy="60" rx="12" ry="5.5" transform="rotate(-24 32 60)" />
        </svg>
        <div className="relative flex h-full flex-col items-center justify-center px-[13%] text-center">
          <span className="text-[6px] uppercase tracking-[0.24em] text-[#A75432]">{heading}</span>
          <p className="mt-2 font-display font-semibold leading-none" style={{ fontSize: 'clamp(1.35rem, 8.5cqw, 1.95rem)' }}>{name}</p>
          <div className="my-2.5 flex items-center gap-2 text-[#B45F3D]">
            <span className="h-px w-5 bg-current opacity-50" />
            <span className="h-1 w-1 rotate-45 border border-current" />
            <span className="h-px w-5 bg-current opacity-50" />
          </div>
          <p className="font-display text-[8px] italic text-[#7A3D25]">golden hours, soft light</p>
          <div className="mt-3 space-y-1.5 text-[#5E2E1C]/20">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'ocean-calm') {
    return (
      <Frame className="text-[#163A3A]" style={{ background: 'linear-gradient(168deg, #F4FBFA 0%, #DDF0EE 45%, #C2E3E0 68%, #A6D2CF 100%)' }}>
        <div className="absolute left-1/2 top-[8%] h-16 w-16 -translate-x-1/2 rounded-full bg-white/50 blur-xl" />
        {[[16, 28], [82, 22], [24, 52], [74, 48], [12, 68], [88, 64]].map(([left, top], index) => (
          <span key={index} className="absolute rounded-full border border-white/70 bg-white/25" style={{ left: `${left}%`, top: `${top}%`, width: 3 + (index % 3), height: 3 + (index % 3) }} />
        ))}
        <svg viewBox="0 0 800 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[30%] w-full text-[#7FBDB8]/50">
          <path d="M0 260V150c64-26 128-26 192 0s128 26 192 0 128-26 192 0 128 26 224 0v110Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 800 180" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[14%] w-full text-[#2F7F7B]/60">
          <path d="M0 180v-44c92-30 180-30 272 0s180 30 272 0 170-26 256 0v44Z" fill="currentColor" />
        </svg>
        <div className="relative flex h-full flex-col items-center justify-center px-[13%] text-center">
          <span className="text-[6px] uppercase tracking-[0.24em] text-[#2F7F7B]">{heading}</span>
          <p className="mt-2 font-display font-medium leading-none">
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(100deg, #1F5E5A, #3E8C8A 55%, #7FBDB8)', fontSize: 'clamp(1.35rem, 8.5cqw, 1.95rem)' }}>{name}</span>
          </p>
          <div className="my-2.5 flex items-center gap-1.5 text-[#5A9C97]">
            <span className="h-px w-6 bg-current opacity-50" />
            <svg viewBox="0 0 40 16" aria-hidden="true" className="h-3 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 11c5-5 9-5 14 0s9 5 14 0 8-4 8-4" /></svg>
            <span className="h-px w-6 bg-current opacity-50" />
          </div>
          <p className="font-display text-[8px] italic text-[#285F5B]">a calm little wish</p>
          <div className="mt-3 space-y-1.5 text-[#3D605E]/20">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'art-deco-gala') {
    return (
      <Frame className="text-[#F5EAD2]" style={{ background: 'radial-gradient(120% 90% at 50% 0%, #17453B 0%, #0E3029 45%, #061A16 100%)' }}>
        <div
          className="absolute inset-x-0 top-0 h-[58%] opacity-60"
          style={{
            background: 'repeating-conic-gradient(from 270deg at 50% 0%, rgba(212,175,106,0.18) 0deg 1.2deg, transparent 1.2deg 9deg)',
            maskImage: 'linear-gradient(to bottom, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
          }}
        />
        <div className="absolute inset-[6.5%] border border-[#D4AF6A]/45" />
        <div className="absolute inset-[8%] border border-[#D4AF6A]/20" />
        {['left-[6.5%] top-[6.5%]', 'right-[6.5%] top-[6.5%] -scale-x-100', 'left-[6.5%] bottom-[6.5%] -scale-y-100', 'right-[6.5%] bottom-[6.5%] -scale-100'].map((position) => (
          <svg key={position} viewBox="0 0 120 120" aria-hidden="true" className={`absolute w-[19%] text-[#D4AF6A]/70 ${position}`} fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 116V44C4 22 22 4 44 4h72" />
            <path d="M18 116V48c0-16 12-28 28-30h70" opacity=".55" />
            <circle cx="34" cy="34" r="2.4" fill="currentColor" stroke="none" />
          </svg>
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[14%] text-center">
          <span className="text-[6px] uppercase tracking-[0.3em] text-[#D4AF6A]">{heading}</span>
          <p className="mt-2 font-display font-semibold uppercase leading-none text-[#F7EFD9]" style={{ fontSize: 'clamp(1.25rem, 8cqw, 1.85rem)', letterSpacing: '0.02em' }}>{name}</p>
          <div className="my-2.5 flex items-center gap-2 text-[#D4AF6A]">
            <span className="h-px w-5 bg-current opacity-55" />
            <span className="h-1.5 w-1.5 rotate-45 border border-current" />
            <span className="h-px w-5 bg-current opacity-55" />
          </div>
          <p className="font-display text-[8px] italic text-[#E7CF9B]">an evening to remember</p>
          <div className="mt-3 space-y-1.5 text-[#DCE6DA]/25">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'kraft-twine') {
    return (
      <Frame className="grain-overlay text-[#3A2B1B]" style={{ background: 'radial-gradient(110% 85% at 30% 0%, #F1E4CD 0%, #E4D3B6 55%, #CDB691 100%)' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-[0.14]" />
        <div className="absolute inset-[7%] rotate-[-1deg] overflow-hidden rounded-[2px] bg-[#F7EFDD] shadow-[0_8px_16px_-8px_rgba(58,43,27,0.7)] ring-1 ring-[#3A2B1B]/10">
          <span className="absolute left-[12%] right-[12%] top-[7%] h-px bg-[#9C7B4F]/60" />
          <span className="absolute left-[16%] right-[16%] top-[8.5%] h-px bg-[#B0925F]/50" />
          <svg viewBox="0 0 120 60" aria-hidden="true" className="absolute left-1/2 top-[3%] w-[20%] -translate-x-1/2 text-[#9C7B4F]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M60 34C48 24 34 22 28 30c-6 8 4 16 14 12 10-4 16-10 18-16" />
            <path d="M60 34c12-10 26-12 32-4 6 8-4 16-14 12-10-4-16-10-18-16" />
            <path d="M60 34v12" />
          </svg>
          <div className="absolute right-[7%] top-[14%] grid h-6 w-6 place-items-center rounded-[1px] border border-dashed border-[#9C7B4F]/70 bg-[#EFE1C7]">
            <span className="text-[3.2px] font-bold uppercase leading-tight tracking-[0.1em] text-[#7A5B36]">made<br />with<br />love</span>
          </div>
          <div className="relative flex h-full flex-col justify-center px-[11%]">
            <p className="font-script text-[#7A4A2E]" style={{ fontSize: 'clamp(12px, 5.6cqw, 16px)' }}>Dear {name},</p>
            <p className="mt-1 font-display text-[8px] text-[#4A3520]">{heading}</p>
            <div className="mt-3 space-y-1.5 text-[#3A2B1B]/20">
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-4/5 bg-current" />
              <span className="block h-px w-2/3 bg-current" />
            </div>
            <p className="mt-3 text-right font-script text-[#6B4329]" style={{ fontSize: 'clamp(10px, 4.4cqw, 13px)' }}>— {name}</p>
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'sakura-note') {
    return (
      <Frame className="text-[#3A2630]" style={{ backgroundColor: '#FDF5F4', backgroundImage: 'repeating-linear-gradient(0deg, rgba(58,38,48,0.04) 0 1px, transparent 1px 7px), radial-gradient(120% 90% at 50% 0%, #FFFCFA 0%, #F9E9EA 55%, #F2D8DD 100%)' }}>
        <svg viewBox="0 0 220 150" aria-hidden="true" className="absolute -left-2 -top-2 w-[48%] text-[#7A5560]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-4 8C48 26 76 46 98 76c14 20 30 32 52 40" />
          {[[50, 20], [72, 38], [96, 68], [124, 96]].map(([x, y], index) => (
            <g key={index} fill={index % 2 ? '#F2C0C9' : '#E9A7B6'} stroke="none" opacity=".9">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse key={angle} cx={x} cy={y - 4} rx="2.2" ry="4.2" transform={`rotate(${angle} ${x} ${y})`} />
              ))}
              <circle cx={x} cy={y} r="1.5" fill="#B0506A" />
            </g>
          ))}
        </svg>
        <svg viewBox="0 0 220 160" aria-hidden="true" className="absolute -bottom-2 -right-2 w-[52%] -scale-x-100 text-[#7A5560]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-4 12C44 28 78 52 100 84c16 22 34 36 58 46" />
          {[[46, 22], [72, 44], [98, 76]].map(([x, y], index) => (
            <g key={index} fill={index % 2 ? '#E9A7B6' : '#F2C0C9'} stroke="none" opacity=".85">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse key={angle} cx={x} cy={y - 3.8} rx="2" ry="3.8" transform={`rotate(${angle} ${x} ${y})`} />
              ))}
              <circle cx={x} cy={y} r="1.4" fill="#B0506A" />
            </g>
          ))}
        </svg>
        {[[18, 42], [80, 18], [70, 66], [26, 75]].map(([left, top], index) => (
          <span key={index} className="absolute rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#EFB3C0]/60" style={{ left: `${left}%`, top: `${top}%`, width: 4 + (index % 2), height: 6 + (index % 2), transform: `rotate(${index * 22 - 20}deg)` }} />
        ))}
        <div className="relative flex h-full flex-col items-center justify-center px-[14%] text-center">
          <span className="text-[6px] uppercase tracking-[0.24em] text-[#B0506A]">{heading}</span>
          <p className="mt-2 font-display font-medium leading-none text-[#3A2630]" style={{ fontSize: 'clamp(1.35rem, 8.5cqw, 1.95rem)' }}>{name}</p>
          <span className="my-2 h-px w-9 bg-[#C2607C]/40" />
          <p className="font-display text-[8px] italic text-[#8A3F57]">a little bloom</p>
          <span className="mt-3 grid h-6 w-6 place-items-center rounded-[2px] bg-[#C2607C] text-[7px] font-semibold text-[#FDF3F4]">{name.slice(0, 1).toUpperCase()}</span>
        </div>
      </Frame>
    )
  }

  if (id === 'retro-postcard') {
    return (
      <Frame className="text-[#2E3A44]" style={{ background: 'radial-gradient(110% 85% at 20% 0%, #FBF2DF 0%, #F1E2C6 52%, #E2CCA6 100%)' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-[0.12]" />
        <div className="absolute inset-[7%] rotate-[1deg] overflow-hidden rounded-[2px] bg-[#FCF4E2] shadow-[0_10px_20px_-10px_rgba(46,58,68,0.7)]">
          <div className="absolute inset-x-0 top-0 h-[5px]" style={{ backgroundImage: 'repeating-linear-gradient(115deg, #C95A3E 0 5px, transparent 5px 10px, #2E4E6B 10px 15px, transparent 15px 20px)' }} />
          <div className="absolute inset-x-0 bottom-0 h-[5px]" style={{ backgroundImage: 'repeating-linear-gradient(115deg, #C95A3E 0 5px, transparent 5px 10px, #2E4E6B 10px 15px, transparent 15px 20px)' }} />
          <div className="absolute right-[8%] top-[12%] grid h-9 w-7 place-items-center rounded-[1px] border border-[#2E4E6B]/25 bg-[#F6E7C8]">
            <span className="mt-4 text-[3px] font-bold uppercase tracking-[0.08em] text-[#2E4E6B]">wishify</span>
          </div>
          <div className="relative flex h-full flex-col justify-center px-[10%]">
            <p className="text-[5.5px] uppercase tracking-[0.24em] text-[#C95A3E]">a postcard for</p>
            <p className="mt-1 font-script text-[#2E4E6B]" style={{ fontSize: 'clamp(1.25rem, 7.5cqw, 1.8rem)' }}>{name}</p>
            <p className="mt-1 font-display text-[8px] text-[#C95A3E]">{heading}</p>
            <div className="mt-2 h-px w-10 bg-[#2E4E6B]/20" />
            <div className="mt-2 space-y-1.5 text-[#2E4E6B]/20">
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-4/5 bg-current" />
            </div>
            <p className="mt-3 text-right font-script text-[#2E4E6B]" style={{ fontSize: 'clamp(9px, 4cqw, 12px)' }}>wish you were here</p>
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'cherry-gingham') {
    return (
      <Frame
        className="text-[#3E2430]"
        style={{
          backgroundColor: '#FFF8F2',
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(178,58,75,0.16) 0 8px, transparent 8px 16px), repeating-linear-gradient(90deg, rgba(178,58,75,0.16) 0 8px, transparent 8px 16px)',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'radial-gradient(95% 85% at 50% 15%, rgba(255,255,255,0.92), rgba(255,248,242,0.42) 66%, rgba(255,248,242,0.7))' }} />
        <svg viewBox="0 0 170 130" aria-hidden="true" className="absolute -right-2 -top-2 w-[32%] rotate-[8deg] text-[#B23A4B]/75" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M18 13c18 10 31 25 38 46 5 17 15 30 31 40" strokeWidth="1.3" opacity=".55" />
          <path d="M55 60c14-2 28-8 39-20M76 84c11 2 22 0 32-6" strokeWidth=".9" opacity=".45" />
          <circle cx="104" cy="35" r="12" fill="#B23A4B" stroke="none" />
          <circle cx="128" cy="51" r="10" fill="#B23A4B" stroke="none" />
          <path d="M50 25c8-7 19-9 27-5-3 10-12 15-23 14Z" fill="#4F7A52" stroke="none" opacity=".85" />
        </svg>
        <div className="relative flex h-full items-center justify-center px-[9%]">
          <div className="relative w-full overflow-hidden rounded-[12px] border border-[#B23A4B]/20 bg-[#FFFDF8] px-[10%] py-[14%] text-center shadow-[0_8px_18px_-8px_rgba(89,31,43,0.6)]">
            <span className="absolute inset-[5px] rounded-[8px] border border-dashed border-[#B23A4B]/20" />
            <span className="text-[5px] uppercase tracking-[0.24em] text-[#B23A4B]/85">{heading}</span>
            <p className="mt-1 font-display font-semibold leading-none text-[#3E2430]" style={{ fontSize: 'clamp(1.2rem, 7.5cqw, 1.7rem)' }}>{name}</p>
            <span className="my-1.5 mx-auto block h-px w-8 bg-[#B23A4B]/30" />
            <p className="font-display text-[7px] italic text-[#6B3A47]">picked with love</p>
            <div className="mt-3 space-y-1 text-[#3E2430]/15">
              <span className="mx-auto block h-px w-16 bg-current" />
              <span className="mx-auto block h-px w-10 bg-current" />
            </div>
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'blue-willow') {
    return (
      <Frame className="text-[#193D57]" style={{ background: 'radial-gradient(110% 90% at 50% 0%, #FFFEFC 0%, #F1F8FA 52%, #DDEBF0 100%)' }}>
        <div className="absolute inset-[5%] rounded-[50%] border border-[#1F4E79]/30" />
        <div className="absolute inset-[6.6%] rounded-[50%] border border-[#1F4E79]/15" />
        <div className="absolute inset-[7.8%] rounded-[50%] border border-dashed border-[#1F4E79]/12" />
        <svg viewBox="0 0 190 190" aria-hidden="true" className="absolute -left-2 -top-2 w-[38%] text-[#1F4E79]/65" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M10 180C48 153 69 119 83 78c9-26 25-47 50-61" strokeWidth="1.2" opacity=".62" />
          <path d="M31 160c23-8 42-24 56-46M59 112c-5-17 0-30 13-39" strokeWidth=".8" opacity=".48" />
          {[[45, 143, -34, 13, 5.5], [60, 121, 29, 12, 5], [74, 96, -37, 11, 4.5]].map(([cx, cy, rotate, rx, ry], index) => (
            <ellipse key={index} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rotate} ${cx} ${cy})`} strokeWidth=".9" opacity=".62" />
          ))}
          <g transform="translate(124 16)" fill="currentColor" stroke="none" opacity=".5">
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse key={angle} cx="0" cy="-9" rx="4" ry="8" transform={`rotate(${angle})`} />
            ))}
          </g>
        </svg>
        <svg viewBox="0 0 120 64" aria-hidden="true" className="absolute right-[14%] top-[13%] w-[18%] text-[#1F4E79]/45" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M8 50c18-2 31-10 41-24 7-10 16-13 27-9-7 3-11 8-13 15 7-3 14-2 20 3-9 1-16 5-21 12-8 12-21 17-36 15 9-4 15-10 18-19" />
          <path d="M86 51c6-9 10-19 12-30" opacity=".45" />
        </svg>
        <div className="relative flex h-full flex-col items-center justify-center px-[16%] text-center">
          <span className="text-[5.5px] uppercase tracking-[0.26em] text-[#1F4E79]">{heading}</span>
          <p className="mt-1 font-display font-medium leading-tight text-[#153A57]" style={{ fontSize: 'clamp(1.3rem, 8cqw, 1.9rem)' }}>{name}</p>
          <span className="my-1.5 h-px w-8 bg-[#1F4E79]/30" />
          <p className="font-display text-[7px] italic text-[#55788D]">blue &amp; white</p>
          <span className="mt-2 grid h-5 w-5 place-items-center rounded-full border border-[#1F4E79]/35 font-display text-[7px] font-semibold text-[#1F4E79]">
            {(name || 'W').slice(0, 1).toUpperCase()}
          </span>
        </div>
      </Frame>
    )
  }

  if (id === 'terrazzo-studio') {
    return (
      <Frame className="bg-[#F4ECDF] text-[#211E1D]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(100% 80% at 10% 0%, #FBF6EE, #EDE2D1)' }} />
        {TERRAZZO_MINI_CHIPS.map((chip, index) => (
          <span
            key={index}
            className="absolute opacity-80"
            style={{
              left: `${chip.left}%`,
              top: `${chip.top}%`,
              width: `${chip.width}%`,
              height: `${chip.height}%`,
              backgroundColor: chip.color,
              clipPath: chip.shape,
              transform: `rotate(${chip.rotate}deg)`,
            }}
          />
        ))}
        <div className="relative flex h-full items-center justify-center px-[8%]">
          <div className="relative w-full rotate-[0.5deg] border-2 border-[#211E1D] bg-[#FFFCF5] px-[9%] py-[12%] shadow-[5px_5px_0_#211E1D]">
            <span className="absolute -top-[0.32rem] left-[8%] bg-[#211E1D] px-1.5 py-0.5 text-[4px] font-bold uppercase tracking-[0.18em] text-[#FFFCF5]">{heading}</span>
            <div className="flex items-center justify-between text-[4.5px] font-semibold uppercase tracking-[0.2em]">
              <span>a little wish</span>
              <span className="text-[#8A7B6B]">no. 20</span>
            </div>
            <p className="mt-3 font-sans font-extrabold uppercase leading-[0.88] tracking-[-0.05em]" style={{ fontSize: 'clamp(1.25rem, 8.5cqw, 1.9rem)' }}>{name}</p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 text-[#E8607A]">✦</span>
              <span className="h-px flex-1 bg-[#211E1D]/20" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#2F8F8A]" />
            </div>
            <p className="mt-2 font-display text-[7px] italic text-[#2F8F8A]">{heading}</p>
            <div className="mt-2 space-y-1 text-[#211E1D]/15">
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-3/4 bg-current" />
            </div>
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'pressed-indigo') {
    return (
      <Frame className="grain-overlay bg-[#102145] text-[#EAF1F7]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(110% 85% at 50% 0%, #244477, #0A1733)' }} />
        <svg viewBox="0 0 170 270" aria-hidden="true" className="absolute -left-3 -top-4 w-[46%] rotate-[18deg] text-[#DCE9F4]/55" fill="currentColor">
          <path d="M84 266c-2-42 0-82 7-119 5-25 8-48 5-72" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".85" />
          {Array.from({ length: 10 }, (_, index) => {
            const y = 230 - index * 18
            const spread = 13 + index * 2.6
            return (
              <g key={index} opacity={0.84 - index * 0.04}>
                <ellipse cx={84 - spread} cy={y} rx={spread} ry={3.7} transform={`rotate(-22 ${84 - spread} ${y})`} />
                <ellipse cx={84 + spread} cy={y} rx={spread} ry={3.7} transform={`rotate(22 ${84 + spread} ${y})`} />
              </g>
            )
          })}
        </svg>
        <svg viewBox="0 0 120 160" aria-hidden="true" className="absolute -right-2 top-[7%] w-[24%] text-[#C8DCEB]/65" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M14 150c20-31 34-62 42-94 4-16 10-30 20-42" strokeWidth="1.2" opacity=".8" />
          <g transform="translate(62 31)" fill="currentColor" stroke="none" opacity=".75">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse key={angle} cx="0" cy="-9" rx="3" ry="7" transform={`rotate(${angle})`} />
            ))}
          </g>
        </svg>
        <div className="absolute inset-[6%] border border-[#D7E5F0]/20" />
        <div className="relative flex h-full flex-col items-center justify-center px-[15%] text-center">
          <span className="text-[5px] uppercase tracking-[0.27em] text-[#AFC9E0]">{heading}</span>
          <p className="mt-1 font-display font-medium leading-tight text-[#F3F7FA]" style={{ fontSize: 'clamp(1.3rem, 8cqw, 1.9rem)' }}>{name}</p>
          <span className="my-1.5 h-px w-8 bg-[#AFC9E0]/40" />
          <p className="font-display text-[7px] italic text-[#C9DDEB]">pressed in indigo</p>
          <div className="mt-3 space-y-1 text-[#D5E2ED]/25">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  if (id === 'rose-window') {
    return (
      <Frame className="bg-[#090D1C] text-[#F5E8D0]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(110% 80% at 50% 0%, #1D2440, #070A16)' }} />
        <div
          className="absolute left-1/2 top-[5%] h-[37%] w-[58%] -translate-x-1/2 rounded-full border border-[#D9B26A]/70 p-[2%] shadow-[0_0_24px_-6px_rgba(217,178,106,0.7)]"
          style={{ backgroundColor: '#080B16' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full" style={{ backgroundImage: 'repeating-conic-gradient(from -8deg at 50% 50%, #6D2342 0deg 12deg, #1D3E66 12deg 24deg, #2C5C4B 24deg 36deg, #7C2D4D 36deg 48deg, #A66B2D 48deg 60deg, #254B70 60deg 72deg)' }}>
            <div className="absolute inset-0" style={{ backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg 14.4deg, rgba(217,178,106,0.7) 14.4deg 15deg)' }} />
            <div className="absolute inset-[16%] rounded-full border border-[#D9B26A]/55" />
            <div className="absolute inset-[34%] rounded-full border border-[#D9B26A]/45 bg-[#0B1124]/85" />
            <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 50% 40%, rgba(255,237,195,0.28), transparent 52%)' }} />
          </div>
        </div>
        <div className="absolute inset-[5.5%] border border-[#D9B26A]/25" />
        <div className="relative flex h-full flex-col items-center justify-center px-[15%] pt-[36%] text-center">
          <span className="text-[5px] uppercase tracking-[0.28em] text-[#D9B26A]">{heading}</span>
          <p className="mt-1 font-display font-semibold leading-tight text-[#F7EFD9]" style={{ fontSize: 'clamp(1.25rem, 8cqw, 1.8rem)' }}>{name}</p>
          <span className="my-1.5 h-px w-8 bg-[#D9B26A]/45" />
          <p className="font-display text-[7px] italic text-[#E7CF9B]">every colour, one window</p>
          <div className="mt-2 space-y-1 text-[#DCD4C3]/25">
            <span className="mx-auto block h-px w-16 bg-current" />
            <span className="mx-auto block h-px w-10 bg-current" />
          </div>
        </div>
      </Frame>
    )
  }

  return <Frame className="bg-cream" />
}
