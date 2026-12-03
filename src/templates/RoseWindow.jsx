import { Diamond, Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

const GLASS =
  'repeating-conic-gradient(from -8deg at 50% 50%, #6D2342 0deg 12deg, #1D3E66 12deg 24deg, #2C5C4B 24deg 36deg, #7C2D4D 36deg 48deg, #A66B2D 48deg 60deg, #254B70 60deg 72deg, #6D2342 72deg 84deg, #1D3E66 84deg 96deg, #2C5C4B 96deg 108deg, #7C2D4D 108deg 120deg)'

const LEAD_LINES =
  'repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg 14.4deg, rgba(217,178,106,0.65) 14.4deg 15deg)'

/** A rose window in jewel glass, leaded in gold, above a quiet inscription. */
export default function RoseWindow({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#090D1C] text-[#F5E8D0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 80% at 50% 0%, #1D2440 0%, #0C1125 48%, #070A16 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[4%] h-[36%] w-[76%] -translate-x-1/2 rounded-full border-[3px] border-[#D9B26A]/70 p-[1.5%] shadow-[0_0_50px_-10px_rgba(217,178,106,0.7)]"
          style={{ backgroundColor: '#080B16' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full" style={{ backgroundImage: GLASS }}>
            <div className="absolute inset-0" style={{ backgroundImage: LEAD_LINES }} />
            <div className="absolute inset-[8%] rounded-full border-2 border-[#D9B26A]/55" />
            <div className="absolute inset-[22%] rounded-full border border-[#D9B26A]/45" />
            <div className="absolute inset-[34%] rounded-full border border-[#D9B26A]/35" />
            <div className="absolute inset-[44%] rounded-full bg-[#0B1124]/90 ring-2 ring-[#D9B26A]/70" />
            <div className="absolute left-1/2 top-1/2 h-[8%] w-[8%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4D792] shadow-[0_0_18px_5px_rgba(244,215,146,0.45)]" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 50% 40%, rgba(255,237,195,0.33), transparent 50%), radial-gradient(circle, transparent 54%, rgba(5,8,18,0.66) 100%)',
              }}
            />
          </div>
        </div>

        <div
          className="absolute left-1/2 top-[41%] h-[13%] w-[64%] -translate-x-1/2 blur-md"
          style={{
            background:
              'linear-gradient(to bottom, rgba(217,178,106,0.16), rgba(217,178,106,0.03) 55%, transparent)',
          }}
        />
        <div className="absolute inset-[5.5%] border border-[#D9B26A]/25" />
        <div className="absolute inset-[6.5%] border border-[#D9B26A]/10" />
        {['left-[5.5%] top-[5.5%]', 'right-[5.5%] top-[5.5%] -scale-x-100', 'left-[5.5%] bottom-[5.5%] -scale-y-100', 'right-[5.5%] bottom-[5.5%] -scale-100'].map((position) => (
          <svg
            key={position}
            viewBox="0 0 100 100"
            aria-hidden="true"
            className={`absolute w-[12%] text-[#D9B26A]/50 ${position}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <path d="M2 98V32C2 15 15 2 32 2h66" />
            <path d="M10 98V36c0-14 12-26 26-26h62" opacity=".55" />
            <circle cx="26" cy="26" r="2" fill="currentColor" stroke="none" />
          </svg>
        ))}
      </div>

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-start px-[14%] pb-[9%] text-center">
        <span aria-hidden="true" className="wish-layout-spacer h-[39%] w-px shrink-0" />

        <div className="flex items-center gap-2 text-[#D9B26A]">
          <Diamond />
          <span className="wish-label font-medium uppercase tracking-[0.32em]">{occasionLabel}</span>
          <Diamond />
        </div>

        <p className="wish-small mt-3 font-display italic text-[#B9A77E]">a wish in stained glass for</p>

        <h1 className="wish-name-sm mt-1 font-display font-semibold text-[#F7EFD9]">{recipient}</h1>

        <div className="mx-auto mt-2 flex w-40 items-center gap-2 text-[#D9B26A]">
          <span className="h-px flex-1 bg-current opacity-40" />
          <SparkleIcon className="h-3.5 w-3.5" />
          <span className="h-px flex-1 bg-current opacity-40" />
        </div>

        <h2 className="wish-heading mt-2 font-display italic text-[#E7CF9B]">{heading}</h2>

        <Message text={message} className="mx-auto mt-2 max-w-[40ch] text-[#DCD4C3]/90" />

        <div className="mt-3 flex flex-col items-center gap-3">
          <SenderLine className="font-display italic text-[#E7CF9B]" name={sender} prefix="Yours, in light," />
          <span className="wish-label uppercase tracking-[0.26em] text-[#9C8E71]">
            {relationship ? `for my ${relationship.toLowerCase()}` : 'every colour, one window'}
          </span>
        </div>
      </div>
    </div>
  )
}
