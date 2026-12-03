import { Message, SenderLine, wishCopy } from './parts.jsx'

function CherryBranch({ className = '' }) {
  return (
    <svg
      viewBox="0 0 170 130"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13c18 10 31 25 38 46 5 17 15 30 31 40" strokeWidth="1.3" opacity=".55" />
      <path d="M55 60c14-2 28-8 39-20M76 84c11 2 22 0 32-6" strokeWidth=".9" opacity=".45" />
      <path d="M95 40c5-8 13-13 23-14M124 53c4-6 10-10 17-11" strokeWidth="1" opacity=".7" />
      <g fill="#B23A4B" stroke="none">
        <circle cx="104" cy="35" r="12" />
        <circle cx="128" cy="51" r="10" />
        <circle cx="96" cy="73" r="9" />
      </g>
      <g fill="#4F7A52" stroke="none" opacity=".85">
        <path d="M50 25c8-7 19-9 27-5-3 10-12 15-23 14Z" />
        <path d="M33 41c-7-7-9-17-5-25 8 4 13 13 11 22Z" />
        <path d="M70 101c-2-10 2-18 11-23 4 9 1 18-8 24Z" />
      </g>
      <circle cx="118" cy="35" r="2.4" fill="#FFF8F2" stroke="none" opacity=".8" />
      <circle cx="131" cy="49" r="2" fill="#FFF8F2" stroke="none" opacity=".8" />
    </svg>
  )
}

/** Red gingham, cream lace and a pair of hand-drawn cherries. */
export default function CherryGingham({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#FFF8F2] text-[#3E2430]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: '#FFF8F2',
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(178,58,75,0.16) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgba(178,58,75,0.16) 0 14px, transparent 14px 28px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 0%, rgba(255,255,255,0.9) 0%, rgba(255,248,242,0.34) 58%, rgba(255,248,242,0.68) 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <CherryBranch className="absolute -right-2 -top-3 w-[32%] rotate-[8deg] text-[#B23A4B]/75" />
        <CherryBranch className="absolute -bottom-4 -left-3 w-[28%] -scale-100 text-[#B23A4B]/45" />
      </div>

      <div
        data-wish-content
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-[7%] py-[3%]"
      >
        <div className="relative flex w-full max-w-[37rem] flex-1 flex-col rotate-[-0.6deg]">
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.8rem] border border-[#B23A4B]/20 bg-[#FFFDF8] px-[9%] py-[5%] text-center shadow-[0_24px_60px_-28px_rgba(89,31,43,0.65)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[0.6rem] rounded-[1.35rem] border border-dashed border-[#B23A4B]/20"
            />

            <p className="wish-label font-medium uppercase tracking-[0.3em] text-[#B23A4B]/85">
              {occasionLabel}
            </p>

            <p className="wish-small mt-6 font-display italic text-[#8A5E6B]">picked with love for</p>
            <h1 className="wish-name mt-2 font-display font-semibold text-[#3E2430]">{recipient}</h1>

            <div className="mx-auto mt-4 flex w-36 items-center gap-2 text-[#B23A4B]">
              <span className="h-px flex-1 bg-current opacity-35" />
              <svg viewBox="0 0 32 26" aria-hidden="true" className="h-4 w-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                <path d="M8 22c2-8 8-13 16-14M14 12c-1-4 1-7 4-8M20 11c3-3 6-3 9-1" />
                <circle cx="10" cy="20" r="3.2" fill="#B23A4B" stroke="none" />
                <circle cx="21" cy="18" r="2.8" fill="#B23A4B" stroke="none" />
                <path d="M16 7c-3-3-6-2-7 1 3 2 5 1 7-1Zm3-1c3-3 6-2 7 1-3 2-5 1-7-1Z" fill="#4F7A52" stroke="none" />
              </svg>
              <span className="h-px flex-1 bg-current opacity-35" />
            </div>

            <h2 className="wish-heading mt-5 font-script font-semibold text-[#9F2F45]">{heading}</h2>

            <Message text={message} className="mx-auto mt-5 max-w-[32ch] text-[#5A3442]" />

            <div className="mt-7 flex flex-col items-center gap-3">
              <SenderLine className="font-script text-[1.25em] text-[#8F3448]" name={sender} prefix="With a cherry on top," />
              <span className="wish-label uppercase tracking-[0.24em] text-[#9A6B78]">
                {relationship ? `for my ${relationship.toLowerCase()}` : 'a little note, just because'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
