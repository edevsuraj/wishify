import { HeartIcon, Message, SparkleIcon, wishCopy } from './parts.jsx'

/** 16 — Brown paper, garden twine and a pressed-flower stamp. */
export default function KraftTwine({ wish }) {
  const { heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas grain-overlay relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#DFCEB2] text-[#3A2B1B]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 85% at 30% 0%, #F1E4CD 0%, #E4D3B6 55%, #CDB691 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.14]" />

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[8%] py-[11%]">
        <div className="wish-card-stack relative w-full max-w-[36rem] rotate-[-0.8deg]">
          {/* twine */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[-2.5%] z-20 h-px w-[86%] -translate-x-1/2 bg-[#9C7B4F]/70"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[0%] z-20 h-px w-[80%] -translate-x-1/2 bg-[#B0925F]/60"
          />
          <svg
            viewBox="0 0 120 60"
            aria-hidden="true"
            className="absolute left-1/2 top-[-7.5%] z-30 w-[22%] -translate-x-1/2 text-[#9C7B4F]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M60 34C48 24 34 22 28 30c-6 8 4 16 14 12 10-4 16-10 18-16" />
            <path d="M60 34c12-10 26-12 32-4 6 8-4 16-14 12-10-4-16-10-18-16" />
            <path d="M60 34v16M56 50l4-8 4 8" />
          </svg>

          <div className="wish-card-surface relative overflow-hidden rounded-[4px] bg-[#F7EFDD] shadow-[0_20px_45px_-20px_rgba(58,43,27,0.7)] ring-1 ring-[#3A2B1B]/10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 paper-lines opacity-30" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-[2.5%] border border-[#9C7B4F]/25" />

            {/* postage stamp */}
            <div className="absolute right-[6%] top-[5%] rotate-3">
              <div
                className="grid h-12 w-12 place-items-center rounded-[2px] border border-dashed border-[#9C7B4F]/70 bg-[#EFE1C7] text-center"
                style={{ outline: '3px solid #F7EFDD', outlineOffset: '-6px' }}
              >
                <span className="text-[0.42rem] font-bold uppercase leading-tight tracking-[0.1em] text-[#7A5B36]">
                  Made
                  <br />
                  with
                  <br />
                  love
                </span>
              </div>
            </div>

            <div className="wish-card-body relative px-[11%] py-[12%]">
              <div className="flex items-center gap-2 text-[#9C7B4F]">
                <SparkleIcon className="h-3.5 w-3.5" />
                <span className="wish-label uppercase tracking-[0.26em]">Handmade for</span>
              </div>

              <p className="mt-4 font-script text-[#7A4A2E]" style={{ fontSize: 'clamp(1.6rem, 6cqw, 2.2rem)' }}>
                Dear {recipient},
              </p>

              <h2 className="mt-2 font-display text-[#4A3520]" style={{ fontSize: 'clamp(1.3rem, 4.6cqw, 1.7rem)' }}>
                {heading}
              </h2>

              <Message
                text={message}
                className="mt-4 text-[#40301E]"
                style={{ fontSize: 'clamp(1rem, 3.4cqw, 1.2rem)', lineHeight: 1.8 }}
              />

              <div className="mt-7 flex items-end justify-between gap-4">
                <div className="flex items-center gap-2 text-[#9C7B4F]">
                  <HeartIcon className="h-4 w-4" />
                  <span className="h-px w-10 bg-current opacity-40" />
                </div>
                <div className="text-right">
                  <p className="text-[0.6rem] uppercase tracking-[0.22em] text-[#8A7054]">with love,</p>
                  <p className="font-script text-[#6B4329]" style={{ fontSize: 'clamp(1.5rem, 5.4cqw, 2rem)' }}>
                    {sender || 'me'}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[0.66rem] uppercase tracking-[0.2em] text-[#8A7054]/80">
                {relationship ? `for my ${relationship.toLowerCase()}` : 'tied with a little string'}
              </p>
            </div>

            {/* pressed sprig */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 130"
              className="absolute bottom-[3%] left-[3%] w-[16%] text-[#7E8F62]/60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            >
              <path d="M20 126C34 96 42 68 44 30" />
              {[
                [30, 104, -26],
                [36, 84, 24],
                [40, 62, -24],
                [43, 44, 22],
              ].map(([x, y, rotate], index) => (
                <ellipse key={index} cx={x} cy={y} rx="11" ry="5" transform={`rotate(${rotate} ${x} ${y})`} />
              ))}
              <circle cx="46" cy="24" r="4" />
            </svg>
          </div>
        </div>

        <p className="relative z-10 mt-6 text-[0.64rem] uppercase tracking-[0.28em] text-[#6B5844]/65">
          brown paper · garden twine · good intentions
        </p>
      </div>
    </div>
  )
}
