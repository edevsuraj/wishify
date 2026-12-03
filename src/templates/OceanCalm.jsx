import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

/** 14 — Sea glass, soft waves and one long, quiet breath. */
export default function OceanCalm({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#EAF6F4] text-[#163A3A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(168deg, #F4FBFA 0%, #DDF0EE 38%, #C2E3E0 68%, #A6D2CF 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[8%] h-[52%] w-[52%] -translate-x-1/2 rounded-full opacity-70"
          style={{
            background:
              'radial-gradient(circle, #FFFFFF 0%, #D6F1EE 45%, rgba(214,241,238,0) 72%)',
          }}
        />

        {/* rising bubbles */}
        {[
          [16, 28, 5],
          [82, 22, 7],
          [24, 52, 3.5],
          [74, 48, 4.5],
          [12, 68, 3],
          [88, 64, 3.5],
        ].map(([left, top, size], index) => (
          <span
            key={index}
            className="absolute rounded-full border border-white/70 bg-white/25"
            style={{ left: `${left}%`, top: `${top}%`, width: `${size}px`, height: `${size}px` }}
          />
        ))}

        {/* waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 260"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[30%] w-full text-[#7FBDB8]"
        >
          <path d="M0 260V150c64-26 128-26 192 0s128 26 192 0 128-26 192 0 128 26 224 0v110Z" fill="currentColor" opacity=".35" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 800 240"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[22%] w-full text-[#4E9A96]"
        >
          <path d="M0 240V168c70-30 138-30 208 0s138 30 208 0 138-30 208 0 106 26 176 0v72Z" fill="currentColor" opacity=".45" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 800 180"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[13%] w-full text-[#2F7F7B]"
        >
          <path d="M0 180v-44c92-30 180-30 272 0s180 30 272 0 170-26 256 0v44Z" fill="currentColor" opacity=".55" />
        </svg>
      </div>

      <div
        data-wish-content
        className="relative z-10 flex min-h-full flex-col items-center justify-start px-[13%] py-[15%] text-center"
      >
        <span className="flex items-center gap-2 text-[#2F7F7B]">
          <SparkleIcon className="h-3 w-3" />
          <span className="wish-label uppercase tracking-[0.3em]">{occasionLabel}</span>
          <SparkleIcon className="h-3 w-3" />
        </span>

        <p className="wish-small mt-7 font-display italic text-[#5A8B87]">a calm little wish for</p>

        <h1 className="wish-name mt-2 font-display font-medium">
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(100deg, #1F5E5A 0%, #3E8C8A 52%, #7FBDB8 100%)' }}
          >
            {recipient}
          </span>
        </h1>

        <div className="mt-5 flex items-center gap-2 text-[#5A9C97]">
          <span className="h-px w-10 bg-current opacity-50" />
          <svg viewBox="0 0 40 16" aria-hidden="true" className="h-4 w-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M2 11c5-5 9-5 14 0s9 5 14 0 8-4 8-4" />
          </svg>
          <span className="h-px w-10 bg-current opacity-50" />
        </div>

        <h2 className="wish-heading mt-5 font-display italic text-[#285F5B]">{heading}</h2>

        <Message text={message} className="mt-6 w-full text-[#3D605E]" />

        <div className="mt-8 h-px w-12 bg-[#2F7F7B]/40" />
        <SenderLine className="mt-4 font-display italic text-[#2F7F7B]" name={sender} prefix="With the tide," />

        {relationship && (
          <span className="mt-5 rounded-full border border-white/70 bg-white/40 px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.22em] text-[#4C7C78]">
            for my {relationship.toLowerCase()}
          </span>
        )}
      </div>
    </div>
  )
}
