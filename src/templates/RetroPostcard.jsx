import { Message, SenderLine, wishCopy } from './parts.jsx'

/** 18 — Airmail stripes, a vintage stamp and a faraway hello. */
export default function RetroPostcard({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#F0E3CA] text-[#2E3A44]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 85% at 20% 0%, #FBF2DF 0%, #F1E2C6 52%, #E2CCA6 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.12]" />

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[7%] py-[10%]">
        <div className="wish-card-stack relative w-full max-w-[36rem] rotate-[0.7deg]">
          <div className="wish-card-surface relative overflow-hidden rounded-[3px] bg-[#FCF4E2] shadow-[0_22px_45px_-20px_rgba(46,58,68,0.65)]">
            {/* airmail border */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[7px]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(115deg, #C95A3E 0 8px, transparent 8px 16px, #2E4E6B 16px 24px, transparent 24px 32px)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[7px]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(115deg, #C95A3E 0 8px, transparent 8px 16px, #2E4E6B 16px 24px, transparent 24px 32px)',
              }}
            />

            <div className="wish-card-body relative px-[10%] py-[13%]">
              {/* stamp + postmark */}
              <div className="absolute right-[7%] top-[7%] flex items-start gap-2">
                <div className="relative grid h-14 w-12 place-items-center overflow-hidden rounded-[2px] border border-[#2E4E6B]/25 bg-[#F6E7C8] text-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-70"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 50% 32%, #F3C6A6 0 22%, transparent 23%), linear-gradient(180deg, transparent 58%, #A9C9C1 58% 78%, #4E7A72 78%)',
                    }}
                  />
                  <span className="relative mt-8 text-[0.42rem] font-bold uppercase tracking-[0.1em] text-[#2E4E6B]">
                    Wishify
                  </span>
                </div>
                <svg viewBox="0 0 70 60" aria-hidden="true" className="mt-1 w-14 text-[#2E4E6B]/45" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="26" cy="26" r="18" />
                  <circle cx="26" cy="26" r="13" opacity=".6" />
                  <text x="26" y="23" textAnchor="middle" fontSize="5" fill="currentColor" stroke="none" opacity=".75">POST</text>
                  <text x="26" y="30" textAnchor="middle" fontSize="4.5" fill="currentColor" stroke="none" opacity=".6">WITH LOVE</text>
                  <path d="M44 20c8-4 16 4 24 0M44 28c8-4 16 4 24 0M44 36c8-4 16 4 24 0" opacity=".55" />
                </svg>
              </div>

              <p className="wish-label uppercase tracking-[0.28em] text-[#C95A3E]">A postcard for</p>

              <h1 className="wish-name-sm mt-2 font-script text-[#2E4E6B]">{recipient}</h1>

              <p className="mt-1 text-[0.66rem] uppercase tracking-[0.2em] text-[#8A7A62]">{occasionLabel}</p>

              <h2 className="mt-4 font-display text-[#C95A3E]" style={{ fontSize: 'clamp(1.2rem, 4.4cqw, 1.6rem)' }}>
                {heading}
              </h2>

              <div className="mt-2 h-px w-14 bg-[#2E4E6B]/20" />

              <Message text={message} className="mt-4 max-w-[34ch] text-[#3B4750]" />

              <div className="mt-6 flex items-end justify-between gap-4">
                <div className="space-y-1 text-[#2E4E6B]/15">
                  <span className="block h-px w-24 bg-current" />
                  <span className="block h-px w-20 bg-current" />
                  <span className="block h-px w-28 bg-current" />
                </div>
                <div className="text-right">
                  <p className="text-[0.58rem] uppercase tracking-[0.2em] text-[#8A7A62]">wish you were here,</p>
                  <SenderLine className="mt-0.5 font-script text-[#2E4E6B]" name={sender} prefix="" />
                </div>
              </div>

              {relationship && (
                <p className="mt-3 text-[0.62rem] uppercase tracking-[0.2em] text-[#8A7A62]">
                  for my {relationship.toLowerCase()} · with love from afar
                </p>
              )}
            </div>
          </div>
        </div>

        <p className="relative z-10 mt-6 text-[0.64rem] uppercase tracking-[0.28em] text-[#6F7B84]/70">
          par avion · handle with care
        </p>
      </div>
    </div>
  )
}
