import { Diamond, Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

/** 15 — Emerald velvet, gold geometry and old-Hollywood glamour. */
export default function ArtDecoGala({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#08231E] text-[#F5EAD2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 0%, #17453B 0%, #0E3029 42%, #061A16 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* sunburst */}
        <div
          className="absolute inset-x-0 top-0 h-[58%] opacity-60"
          style={{
            background:
              'repeating-conic-gradient(from 270deg at 50% 0%, rgba(212,175,106,0.16) 0deg 1.2deg, transparent 1.2deg 9deg)',
            maskImage: 'linear-gradient(to bottom, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
          }}
        />

        {/* stepped frame */}
        <div className="absolute inset-[6.5%] border border-[#D4AF6A]/45" />
        <div className="absolute inset-[8%] border border-[#D4AF6A]/20" />
        <div className="absolute inset-x-[6.5%] top-[6.5%] h-[3%] border-x border-b border-[#D4AF6A]/25" />
        <div className="absolute inset-x-[6.5%] bottom-[6.5%] h-[3%] border-x border-t border-[#D4AF6A]/25" />

        {/* corner fans */}
        {[
          'left-[6.5%] top-[6.5%]',
          'right-[6.5%] top-[6.5%] -scale-x-100',
          'left-[6.5%] bottom-[6.5%] -scale-y-100',
          'right-[6.5%] bottom-[6.5%] -scale-100',
        ].map((position) => (
          <svg
            key={position}
            viewBox="0 0 120 120"
            aria-hidden="true"
            className={`absolute w-[19%] text-[#D4AF6A]/70 ${position}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M4 116V44C4 22 22 4 44 4h72" />
            <path d="M18 116V48c0-16 12-28 28-30h70" opacity=".55" />
            <path d="M4 106h14M4 94h24M4 82h16" opacity=".7" />
            <path d="M106 4v14M94 4v24M82 4v16" opacity=".7" />
            <circle cx="34" cy="34" r="2.4" fill="currentColor" stroke="none" />
          </svg>
        ))}

        {/* centre line ornaments */}
        <div className="absolute left-1/2 top-[6.5%] h-[5%] w-px -translate-x-1/2 bg-gradient-to-b from-[#D4AF6A]/0 via-[#D4AF6A]/70 to-[#D4AF6A]/0" />
        <div className="absolute bottom-[6.5%] left-1/2 h-[5%] w-px -translate-x-1/2 bg-gradient-to-b from-[#D4AF6A]/0 via-[#D4AF6A]/70 to-[#D4AF6A]/0" />
      </div>

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[14%] py-[16%] text-center">
        <div className="flex items-center gap-2 text-[#D4AF6A]">
          <Diamond />
          <span className="wish-label uppercase tracking-[0.32em]">{occasionLabel}</span>
          <Diamond />
        </div>

        <p className="wish-small mt-7 font-display uppercase tracking-[0.24em] text-[#A8BFAF]">
          {relationship ? `For my ${relationship}` : 'A celebration for'}
        </p>

        <h1
          className="wish-name mt-3 font-display font-semibold uppercase text-[#F7EFD9]"
          style={{ letterSpacing: '0.02em', textShadow: '0 2px 30px rgba(212,175,106,0.18)' }}
        >
          {recipient}
        </h1>

        <div className="mt-5 flex items-center gap-3 text-[#D4AF6A]">
          <span className="h-px w-10 bg-current opacity-55" />
          <SparkleIcon className="h-3.5 w-3.5" />
          <span className="h-px w-10 bg-current opacity-55" />
        </div>

        <h2 className="wish-heading mt-5 font-display italic text-[#E7CF9B]">{heading}</h2>

        <Message text={message} className="mt-6 max-w-[32ch] text-[#DCE6DA]/90" />

        <div className="mt-8 flex items-center gap-2 text-[#D4AF6A]/70">
          <span className="h-px w-6 bg-current" />
          <Diamond />
          <span className="h-px w-6 bg-current" />
        </div>
        <SenderLine className="mt-4 font-display italic text-[#E7CF9B]" name={sender} prefix="Yours in celebration," />

        <p className="wish-label mt-5 uppercase tracking-[0.3em] text-[#A8BFAF]/70">
          An evening to remember
        </p>
      </div>
    </div>
  )
}
