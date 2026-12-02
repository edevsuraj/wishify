import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

function Fern({ className = '' }) {
  return (
    <svg
      viewBox="0 0 170 270"
      aria-hidden="true"
      className={className}
      fill="currentColor"
      stroke="none"
    >
      <path
        d="M84 266c-2-42 0-82 7-119 5-25 8-48 5-72"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".85"
      />
      {Array.from({ length: 12 }, (_, index) => {
        const y = 240 - index * 17
        const spread = 15 + index * 2.3
        const lift = 4.2 - index * 0.12
        return (
          <g key={index} opacity={0.86 - index * 0.035}>
            <ellipse cx={84 - spread} cy={y} rx={spread} ry={lift} transform={`rotate(-22 ${84 - spread} ${y})`} />
            <ellipse cx={84 + spread} cy={y} rx={spread} ry={lift} transform={`rotate(22 ${84 + spread} ${y})`} />
          </g>
        )
      })}
      <ellipse cx="88" cy="61" rx="7" ry="15" transform="rotate(8 88 61)" opacity=".9" />
    </svg>
  )
}

function IndigoBloom({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 160"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 150c20-31 34-62 42-94 4-16 10-30 20-42" strokeWidth="1.25" opacity=".8" />
      <path d="M41 108c-8-12-9-24-4-35M56 73c-1-12 3-22 11-30M70 37c5-8 12-13 21-15" strokeWidth=".8" opacity=".55" />
      <g fill="currentColor" stroke="none" opacity=".55">
        <ellipse cx="34" cy="119" rx="14" ry="5" transform="rotate(-42 34 119)" />
        <ellipse cx="45" cy="98" rx="12" ry="4.5" transform="rotate(38 45 98)" />
        <ellipse cx="56" cy="78" rx="11" ry="4" transform="rotate(-35 56 78)" />
        <ellipse cx="66" cy="58" rx="9" ry="3.6" transform="rotate(32 66 58)" />
      </g>
      <g transform="translate(62 31)" fill="currentColor" stroke="none" opacity=".75">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse key={angle} cx="0" cy="-9" rx="3" ry="7" transform={`rotate(${angle})`} />
        ))}
        <circle cx="0" cy="0" r="2.6" fill="#13264A" />
      </g>
    </svg>
  )
}

/** Cyanotype indigo, white pressed ferns and a quiet botanical keepsake. */
export default function PressedIndigo({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas grain-overlay relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#102145] text-[#EAF1F7]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 85% at 50% 0%, #244477 0%, #172F59 44%, #0A1733 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6D93C4]/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#0A1733]/50 blur-3xl" />

        <Fern className="absolute -left-10 -top-12 w-[46%] rotate-[18deg] text-[#DCE9F4]/55" />
        <Fern className="absolute -bottom-14 -right-10 w-[44%] -scale-100 rotate-[8deg] text-[#DCE9F4]/42" />
        <IndigoBloom className="absolute -right-[2%] top-[8%] w-[22%] rotate-[6deg] text-[#C8DCEB]/70" />
        <IndigoBloom className="absolute -left-[2%] bottom-[10%] w-[20%] -scale-100 text-[#C8DCEB]/45" />

        {[
          [17, 24],
          [74, 19],
          [83, 57],
          [21, 64],
          [68, 79],
          [13, 84],
        ].map(([left, top], index) => (
          <span
            key={index}
            className="absolute rounded-full bg-[#E6F0F8]"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: 2 + (index % 3),
              height: 2 + (index % 3),
              opacity: 0.28 + (index % 4) * 0.08,
            }}
          />
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-[6%] border border-[#D7E5F0]/20" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-[6.8%] border border-[#D7E5F0]/10" />

      <div
        data-wish-content
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-[14%] py-[3%] text-center"
        style={{ justifyContent: 'safe center' }}
      >
        <span className="flex items-center gap-2 text-[#AFC9E0]">
          <SparkleIcon className="h-3 w-3" />
          <span className="wish-label font-medium uppercase tracking-[0.3em]">{occasionLabel}</span>
          <SparkleIcon className="h-3 w-3" />
        </span>

        <p className="wish-small mt-7 font-display italic text-[#A8C1D8]">a cyanotype keepsake for</p>

        <h1 className="wish-name mt-2 font-display font-medium text-[#F3F7FA]">{recipient}</h1>

        <div className="mx-auto mt-4 flex w-40 items-center gap-2 text-[#AFC9E0]">
          <span className="h-px flex-1 bg-current opacity-35" />
          <svg viewBox="0 0 30 30" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.1">
            <path d="M15 27V12M15 18c-4-1-7-4-7-8 4 0 7 3 7 8Zm0 3c4-1 7-4 7-8-4 0-7 3-7 8Z" />
            <path d="M15 12c-2-2-3-5-2-8 3 1 4 4 2 8Z" opacity=".55" />
          </svg>
          <span className="h-px flex-1 bg-current opacity-35" />
        </div>

        <h2 className="wish-heading mt-5 font-display italic text-[#C9DDEB]">{heading}</h2>

        <Message text={message} className="mx-auto mt-6 max-w-[33ch] text-[#D5E2ED]/90" />

        <div className="mt-8 flex flex-col items-center gap-3">
          <SenderLine className="font-display italic text-[#C9DDEB]" name={sender} prefix="Pressed with care," />
          <span className="wish-label uppercase tracking-[0.24em] text-[#8FADC8]">
            {relationship ? `for my ${relationship.toLowerCase()}` : 'light, held in paper'}
          </span>
        </div>
      </div>
    </div>
  )
}
