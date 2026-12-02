import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

/** 13 — Terracotta arches, a low sun and slow golden light. */
export default function SunsetBloom({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#FFF3E4] text-[#4A2A1B]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(168deg, #FFF9F0 0%, #FBE3C8 40%, #F4C69D 70%, #E3A57C 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[12%] h-[58%] w-[58%] -translate-x-1/2 rounded-full opacity-90"
          style={{
            background:
              'radial-gradient(circle, #FFF0C8 0%, #F9CE86 42%, rgba(244,177,105,0) 70%)',
          }}
        />

        {/* arch window */}
        <div className="absolute left-1/2 top-[7%] h-[82%] w-[80%] -translate-x-1/2 rounded-t-[999px] border border-[#B45F3D]/25" />
        <div className="absolute left-1/2 top-[9.5%] h-[77%] w-[73%] -translate-x-1/2 rounded-t-[999px] border border-white/55" />

        {/* sun */}
        <div className="absolute left-1/2 top-[26%] h-[7cqw] w-[7cqw] min-h-[2rem] min-w-[2rem] -translate-x-1/2 rounded-full bg-[#F7C978] shadow-[0_0_40px_10px_rgba(247,201,120,0.45)]" />

        {/* hills */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[24%] w-full text-[#B9653F]"
        >
          <path d="M0 220v-52c84-34 168-38 250-8 82 30 162 32 246 2 80-28 158-30 234 2 24 10 48 18 70 22v34Z" fill="currentColor" opacity=".5" />
          <path d="M0 220v-30c90-26 178-24 264 6 88 30 170 28 254-4 82-32 164-32 246 2 14 6 26 11 36 14v12Z" fill="#8F472C" opacity=".55" />
        </svg>

        {/* leaves */}
        <svg viewBox="0 0 120 160" aria-hidden="true" className="absolute -left-2 bottom-[18%] w-[22%] text-[#8F472C]/45" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
          <path d="M8 156C28 122 34 88 32 46" />
          {[
            [26, 126, -28],
            [30, 104, 24],
            [31, 80, -26],
            [31, 60, 22],
          ].map(([x, y, rotate], index) => (
            <ellipse key={index} cx={x} cy={y} rx="14" ry="6.5" transform={`rotate(${rotate} ${x} ${y})`} />
          ))}
        </svg>
        <svg viewBox="0 0 120 160" aria-hidden="true" className="absolute -right-3 bottom-[16%] w-[24%] -scale-x-100 text-[#8F472C]/40" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
          <path d="M8 156C30 120 38 86 34 40" />
          {[
            [28, 128, 28],
            [33, 104, -24],
            [34, 78, 26],
            [33, 56, -22],
          ].map(([x, y, rotate], index) => (
            <ellipse key={index} cx={x} cy={y} rx="15" ry="7" transform={`rotate(${rotate} ${x} ${y})`} />
          ))}
        </svg>
      </div>

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[13%] py-[15%] text-center">
        <span className="flex items-center gap-2 text-[#A75432]">
          <SparkleIcon className="h-3 w-3" />
          <span className="wish-label uppercase tracking-[0.3em]">{occasionLabel}</span>
          <SparkleIcon className="h-3 w-3" />
        </span>

        <p className="wish-small mt-7 font-display italic text-[#8A5136]">a little sunshine for</p>

        <h1 className="wish-name mt-2 font-display font-semibold text-[#5E2E1C]">{recipient}</h1>

        <div className="mt-5 flex w-full max-w-[15rem] items-center gap-2 text-[#B45F3D]">
          <span className="h-px flex-1 bg-current opacity-40" />
          <span className="h-1.5 w-1.5 rotate-45 border border-current" />
          <span className="h-px flex-1 bg-current opacity-40" />
        </div>

        <h2 className="wish-heading mt-5 font-display italic text-[#7A3D25]">{heading}</h2>

        <Message text={message} className="mt-6 max-w-[33ch] text-[#68402D]" />

        <div className="mt-8 h-px w-12 bg-[#A75432]/45" />
        <SenderLine className="mt-4 font-display italic text-[#7A3D25]" name={sender} prefix="Golden hours," />

        {relationship && (
          <span className="mt-5 rounded-full border border-[#B45F3D]/25 bg-white/40 px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.22em] text-[#8A5136]">
            for my {relationship.toLowerCase()}
          </span>
        )}
      </div>
    </div>
  )
}
