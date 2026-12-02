import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

function PorcelainSprig({ className = '' }) {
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
      <path d="M10 180C48 153 69 119 83 78c9-26 25-47 50-61" strokeWidth="1.2" opacity=".62" />
      <path d="M31 160c23-8 42-24 56-46M59 112c-5-17 0-30 13-39M82 72c13-3 24-12 30-24" strokeWidth=".8" opacity=".48" />
      {[
        [45, 143, -34, 19, 8],
        [60, 121, 29, 17, 7.5],
        [74, 96, -37, 16, 7],
        [88, 69, 31, 14, 6.5],
        [104, 43, -42, 12, 6],
      ].map(([cx, cy, rotate, rx, ry], index) => (
        <g key={index} opacity=".62">
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rotate} ${cx} ${cy})`} strokeWidth=".9" />
          <path d={`M${cx - rx * 0.55} ${cy}c${rx * 0.35}-${ry * 0.5} ${rx * 0.65}-${ry * 0.6} ${rx * 1.05}-${ry * 0.15}`} strokeWidth=".6" opacity=".7" />
        </g>
      ))}
      <g transform="translate(124 16)" fill="currentColor" stroke="none" opacity=".55">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-9" rx="4" ry="8" transform={`rotate(${angle})`} />
        ))}
        <circle cx="0" cy="0" r="3" fill="#F6FAFB" />
      </g>
      <circle cx="112" cy="60" r="2" fill="currentColor" stroke="none" opacity=".4" />
      <circle cx="72" cy="132" r="1.6" fill="currentColor" stroke="none" opacity=".35" />
    </svg>
  )
}

function WillowBird({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 50c18-2 31-10 41-24 7-10 16-13 27-9-7 3-11 8-13 15 7-3 14-2 20 3-9 1-16 5-21 12-8 12-21 17-36 15 9-4 15-10 18-19" opacity=".75" />
      <path d="M86 51c6-9 10-19 12-30M94 30c4-4 9-6 15-6" opacity=".45" />
    </svg>
  )
}

/** Blue-and-white porcelain, willow branches and a fine oval plate. */
export default function BlueWillow({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#F6FAFB] text-[#193D57]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 90% at 50% -10%, #FFFEFC 0%, #F1F8FA 48%, #DDEBF0 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-[#B7D5E3]/35 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#8EB8CD]/25 blur-3xl" />

        <div className="absolute inset-[4.8%] rounded-[50%] border border-[#1F4E79]/30" />
        <div className="absolute inset-[6.4%] rounded-[50%] border border-[#1F4E79]/15" />
        <div className="absolute inset-[7.8%] rounded-[50%] border border-dashed border-[#1F4E79]/12" />

        <PorcelainSprig className="absolute -left-[1%] -top-[1%] w-[30%] text-[#1F4E79]/70" />
        <PorcelainSprig className="absolute -bottom-[1%] -right-[1%] w-[29%] -scale-100 text-[#1F4E79]/65" />
        <WillowBird className="absolute right-[15%] top-[13%] w-[16%] text-[#1F4E79]/45" />
        <WillowBird className="absolute bottom-[15%] left-[13%] w-[13%] -scale-x-100 text-[#1F4E79]/30" />
      </div>

      <div
        data-wish-content
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-[15%] py-[3%] text-center"
        style={{ justifyContent: 'safe center' }}
      >
        <span className="flex items-center gap-2 text-[#1F4E79]">
          <span className="h-px w-6 bg-current opacity-35" />
          <SparkleIcon className="h-3 w-3" />
          <span className="wish-label font-medium uppercase tracking-[0.3em]">{occasionLabel}</span>
          <SparkleIcon className="h-3 w-3" />
          <span className="h-px w-6 bg-current opacity-35" />
        </span>

        <p className="wish-small mt-7 font-display italic text-[#55788D]">a note in blue &amp; white</p>

        <h1 className="wish-name mt-2 font-display font-medium text-[#153A57]">{recipient}</h1>

        <div className="mx-auto mt-4 flex w-40 items-center gap-2 text-[#2B648B]">
          <span className="h-px flex-1 bg-current opacity-35" />
          <svg viewBox="0 0 32 28" aria-hidden="true" className="h-4 w-5" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M16 25c-5-8-10-13-10-18 0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 5-5 10-10 18Z" />
            <path d="M16 14c-2-2-3-4-3-6M16 18c2-2 4-3 6-4" opacity=".55" />
          </svg>
          <span className="h-px flex-1 bg-current opacity-35" />
        </div>

        <h2 className="wish-heading mt-5 font-display italic text-[#1F4E79]">{heading}</h2>

        <Message text={message} className="mx-auto mt-6 max-w-[33ch] text-[#355A6F]" />

        <div className="mt-8 flex flex-col items-center gap-3">
          <SenderLine className="font-display italic text-[#1F4E79]" name={sender} prefix="With blue skies," />
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#1F4E79]/35 font-display text-sm font-semibold text-[#1F4E79]">
            {(sender || recipient || 'W').slice(0, 1).toUpperCase()}
          </span>
          <span className="wish-label uppercase tracking-[0.24em] text-[#6A8A9B]">
            {relationship ? `for my ${relationship.toLowerCase()}` : 'porcelain & quiet light'}
          </span>
        </div>
      </div>
    </div>
  )
}
