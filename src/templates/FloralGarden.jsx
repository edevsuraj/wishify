import { DUST_BITS, Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

function BotanicalSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 190 190"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 178C46 145 64 105 80 65c10-25 25-43 48-53" strokeWidth="1.25" opacity=".72" />
      <path d="M29 158c22-8 42-24 59-46M62 101c-5-18 1-30 15-38M87 66c14-3 25-12 31-25" strokeWidth=".75" opacity=".42" />
      {[
        [42, 137, -36, 18, 8],
        [55, 119, 34, 17, 8],
        [67, 99, -38, 16, 7],
        [78, 78, 30, 15, 7],
        [91, 57, -42, 14, 6],
        [104, 38, 34, 12, 6],
      ].map(([cx, cy, rotate, rx, ry], index) => (
        <ellipse
          key={index}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          transform={`rotate(${rotate} ${cx} ${cy})`}
          strokeWidth=".85"
          opacity=".62"
        />
      ))}
      <g transform="translate(128 12)" opacity=".82">
        <path d="M0 0c-5 12-3 23 6 32 11-4 18-12 18-24C14 7 7 5 0 0Z" strokeWidth="1" />
        <path d="M6 32c-2-13-4-24-6-32M9 28c5-8 10-15 15-20" strokeWidth=".7" />
        <circle cx="-7" cy="30" r="5" strokeWidth=".8" />
        <circle cx="27" cy="38" r="4" strokeWidth=".8" />
      </g>
      <circle cx="23" cy="151" r="1.8" fill="currentColor" stroke="none" opacity=".5" />
      <circle cx="68" cy="91" r="1.2" fill="currentColor" stroke="none" opacity=".45" />
    </svg>
  )
}

/** 3 — Sage botanicals, blush botanicals and an editorial letterpress finish. */
export default function FloralGarden({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#F4F6EC] text-[#2B3B2D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(95% 85% at 50% -10%, #FFFDF5 0%, #F4F7EA 48%, #DFE9D8 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-[18%] h-72 w-72 rounded-full bg-[#E7B7C1]/25 blur-3xl" />
        <div className="absolute -right-16 bottom-[8%] h-80 w-80 rounded-full bg-[#91AD96]/25 blur-3xl" />
        {DUST_BITS.slice(0, 12).map((dust) => (
          <span
            key={dust.id}
            className="fx absolute rounded-full bg-[#8FA98F]"
            style={{
              top: `${dust.top}%`,
              left: `${dust.left}%`,
              width: dust.size * 1.25,
              height: dust.size * 1.25,
              opacity: dust.opacity * 0.34,
              animation: `drift ${dust.duration}s ease-in-out ${dust.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <BotanicalSprig className="pointer-events-none absolute -left-[2%] -top-[1%] w-[25%] text-[#6E8A70] opacity-75" />
      <BotanicalSprig className="pointer-events-none absolute -right-[2%] -top-[1%] w-[25%] -scale-x-100 text-[#6E8A70] opacity-75" />
      <BotanicalSprig className="pointer-events-none absolute -bottom-[1%] -left-[2%] w-[23%] -scale-y-100 text-[#829D82] opacity-55" />
      <BotanicalSprig className="pointer-events-none absolute -bottom-[1%] -right-[2%] w-[23%] -scale-100 text-[#829D82] opacity-55" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4.8%] rounded-[999px_999px_1.5rem_1.5rem] border border-[#557A5C]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6.2%] rounded-[999px_999px_1.15rem_1.15rem] border border-[#557A5C]/10"
      />

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[12%] py-[13%] text-center">
        <div className="flex items-center gap-3 text-[#557A5C]">
          <span className="h-px w-7 bg-current opacity-40" />
          <SparkleIcon className="h-3 w-3 opacity-75" />
          <span className="wish-label font-sans font-medium uppercase tracking-[0.28em]">
            {occasionLabel}
          </span>
          <SparkleIcon className="h-3 w-3 opacity-75" />
          <span className="h-px w-7 bg-current opacity-40" />
        </div>

        <h2 className="wish-heading mt-5 font-script font-semibold tracking-[0.01em] text-[#3C5340]">
          {heading}
        </h2>

        <p className="wish-label mt-7 font-sans font-medium uppercase tracking-[0.24em] text-[#7A8E76]">
          {relationship ? `for my ${relationship.toLowerCase()}` : 'a note for'}
        </p>
        <h1 className="wish-name-sm mt-2 font-script font-bold leading-[1.02] text-[#26382B]">
          {recipient}
        </h1>

        <div className="mt-3 flex w-36 items-center gap-2 text-[#9BAE95]">
          <span className="h-px flex-1 bg-current opacity-60" />
          <span className="h-1 w-1 rotate-45 border border-current" />
          <span className="h-px flex-1 bg-current opacity-60" />
        </div>

        <Message
          text={message}
          className="mt-5 max-w-[32ch] font-sans text-[1.02em] leading-[1.75] text-[#425741]"
        />

        <div className="mt-7 flex items-end gap-2 text-[#7E9A83]">
          <span className="h-px w-8 bg-current opacity-30" />
          <svg viewBox="0 0 44 34" aria-hidden="true" className="h-7 w-9" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M22 31V13M22 18c-5-1-8-4-8-8 5 0 8 3 8 8Zm0 4c5-1 8-4 8-8-5 0-8 3-8 8Z" />
            <circle cx="22" cy="8" r="3" />
            <circle cx="31" cy="11" r="2.4" opacity=".6" />
            <circle cx="13" cy="11" r="2.4" opacity=".6" />
          </svg>
          <span className="h-px w-8 bg-current opacity-30" />
        </div>

        <SenderLine
          className="mt-4 font-script text-[1.35em] text-[#4C654E]"
          name={sender}
          prefix="With warmth,"
        />
      </div>
    </div>
  )
}
