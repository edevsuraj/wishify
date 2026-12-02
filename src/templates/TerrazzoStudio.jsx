import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

const TERRAZZO_CHIPS = [
  { left: 2, top: 4, width: 11, height: 6, rotate: 18, color: '#E8607A', shape: 'polygon(8% 0, 100% 16%, 84% 100%, 0 76%)' },
  { left: 18, top: 1, width: 7, height: 9, rotate: -22, color: '#2F8F8A', shape: 'polygon(18% 0, 100% 24%, 78% 100%, 0 70%)' },
  { left: 36, top: 3, width: 5, height: 4, rotate: 40, color: '#E1A53B', shape: 'polygon(20% 0, 100% 10%, 82% 100%, 0 78%)' },
  { left: 55, top: 1, width: 9, height: 5, rotate: -12, color: '#7C5CE0', shape: 'polygon(0 18%, 88% 0, 100% 78%, 14% 100%)' },
  { left: 76, top: 4, width: 6, height: 8, rotate: 28, color: '#315A8C', shape: 'polygon(14% 0, 100% 20%, 82% 100%, 0 68%)' },
  { left: 89, top: 2, width: 8, height: 5, rotate: -30, color: '#8FAE7A', shape: 'polygon(0 10%, 100% 0, 86% 100%, 16% 82%)' },
  { left: 4, top: 82, width: 8, height: 6, rotate: -16, color: '#315A8C', shape: 'polygon(10% 0, 100% 18%, 84% 100%, 0 72%)' },
  { left: 18, top: 91, width: 6, height: 4, rotate: 34, color: '#E1A53B', shape: 'polygon(0 12%, 100% 0, 88% 100%, 10% 84%)' },
  { left: 33, top: 93, width: 10, height: 5, rotate: -24, color: '#E8607A', shape: 'polygon(16% 0, 100% 22%, 84% 100%, 0 70%)' },
  { left: 55, top: 92, width: 7, height: 7, rotate: 16, color: '#8FAE7A', shape: 'polygon(8% 0, 100% 14%, 82% 100%, 0 78%)' },
  { left: 72, top: 94, width: 9, height: 4, rotate: -32, color: '#7C5CE0', shape: 'polygon(0 18%, 100% 0, 90% 100%, 12% 82%)' },
  { left: 89, top: 88, width: 7, height: 7, rotate: 26, color: '#2F8F8A', shape: 'polygon(18% 0, 100% 20%, 82% 100%, 0 68%)' },
  { left: 7, top: 29, width: 5, height: 8, rotate: 12, color: '#8FAE7A', shape: 'polygon(0 10%, 100% 0, 86% 100%, 12% 84%)' },
  { left: 91, top: 48, width: 5, height: 7, rotate: -18, color: '#E8607A', shape: 'polygon(12% 0, 100% 18%, 84% 100%, 0 72%)' },
]

/** Warm terrazzo, a chunky ink frame and modern poster type. */
export default function TerrazzoStudio({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#F4ECDF] text-[#211E1D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(100% 80% at 10% 0%, #FBF6EE 0%, #F3EBDD 55%, #E8DDCB 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {TERRAZZO_CHIPS.map((chip, index) => (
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
      </div>

      <div
        data-wish-content
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-[7%] py-[2%]"
        style={{ justifyContent: 'safe center' }}
      >
        <div className="relative w-full max-w-[38rem] rotate-[0.5deg] border-2 border-[#211E1D] bg-[#FFFCF5] px-[8%] py-[5%] shadow-[12px_12px_0_#211E1D]">
          <span className="absolute -top-[0.82rem] left-[7%] bg-[#211E1D] px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.24em] text-[#FFFCF5]">
            {occasionLabel}
          </span>
          <span className="absolute -bottom-[0.7rem] right-[7%] h-3 w-16 bg-[#E8607A]" />

          <div className="flex items-center justify-between gap-3 text-[#211E1D]">
            <span className="wish-label font-semibold uppercase tracking-[0.26em]">A little wish</span>
            <span className="wish-label font-semibold uppercase tracking-[0.26em] text-[#8A7B6B]">No. 20</span>
          </div>

          <p className="wish-label mt-8 font-semibold uppercase tracking-[0.24em] text-[#8A7B6B]">
            {relationship ? `For my ${relationship.toLowerCase()}` : 'Made for'}
          </p>

          <h1 className="wish-name mt-3 font-sans font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-[#211E1D]">
            {recipient}
          </h1>

          <div className="mt-6 flex items-center gap-3">
            <SparkleIcon className="h-4 w-4 shrink-0 text-[#E8607A]" />
            <span className="h-px flex-1 bg-[#211E1D]/20" />
            <span className="h-2 w-2 rotate-45 bg-[#2F8F8A]" />
          </div>

          <h2 className="wish-heading mt-5 font-display italic text-[#2F8F8A]">{heading}</h2>

          <Message text={message} className="mt-5 max-w-[35ch] text-[#4D4540]" />

          <div className="mt-7 flex items-end justify-between gap-5">
            <div>
              {sender && (
                <>
                  <p className="wish-label font-semibold uppercase tracking-[0.24em] text-[#8A7B6B]">From</p>
                  <p className="mt-1 font-sans text-[1.05em] font-semibold text-[#211E1D]">{sender}</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-[#E1A53B]" />
              <span className="h-3 w-3 rounded-full bg-[#7C5CE0]" />
              <span className="h-3 w-3 rounded-full bg-[#E8607A]" />
              <span className="h-3 w-3 rounded-full bg-[#2F8F8A]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
