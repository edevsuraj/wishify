import { Message, SenderLine, SparkleIcon, wishCopy } from './parts.jsx'

/** 17 — Cherry blossom, rice paper and a brushstroke of ink. */
export default function SakuraNote({ wish }) {
  const { occasionLabel, heading, recipient, sender, relationship, message } = wishCopy(wish)

  return (
    <div className="wish-canvas relative flex h-full w-full flex-col overflow-y-auto nice-scroll bg-[#FDF5F4] text-[#3A2630]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: '#FDF5F4',
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(58,38,48,0.035) 0 1px, transparent 1px 9px), radial-gradient(120% 90% at 50% 0%, #FFFCFA 0%, #F9E9EA 55%, #F2D8DD 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* branch top-left */}
        <svg viewBox="0 0 220 150" aria-hidden="true" className="absolute -left-3 -top-2 w-[48%] text-[#7A5560]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M-4 8C48 26 76 46 98 76c14 20 30 32 52 40" />
          <path d="M44 24c10-10 22-12 32-6M78 48c14 2 24-2 30-10M112 82c10 8 18 18 18 30" strokeWidth="1" opacity=".7" />
          {[
            [50, 20, '#E9A7B6'],
            [72, 38, '#F2C0C9'],
            [96, 68, '#E9A7B6'],
            [124, 96, '#F2C0C9'],
            [142, 118, '#E9A7B6'],
          ].map(([x, y, color], index) => (
            <g key={index} fill={color} stroke="none" opacity=".85">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cx={x}
                  cy={y - 5}
                  rx="2.6"
                  ry="5"
                  transform={`rotate(${angle} ${x} ${y})`}
                />
              ))}
              <circle cx={x} cy={y} r="1.8" fill="#B0506A" />
            </g>
          ))}
        </svg>

        {/* branch bottom-right */}
        <svg viewBox="0 0 220 160" aria-hidden="true" className="absolute -bottom-3 -right-2 w-[52%] -scale-x-100 text-[#7A5560]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M-4 12C44 28 78 52 100 84c16 22 34 36 58 46" />
          <path d="M42 26c10-10 22-12 32-6M76 54c14 2 24-2 30-10M112 92c10 8 18 16 18 28" strokeWidth="1" opacity=".7" />
          {[
            [46, 22, '#F2C0C9'],
            [72, 44, '#E9A7B6'],
            [98, 76, '#F2C0C9'],
            [126, 106, '#E9A7B6'],
          ].map(([x, y, color], index) => (
            <g key={index} fill={color} stroke="none" opacity=".8">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cx={x}
                  cy={y - 4.5}
                  rx="2.4"
                  ry="4.6"
                  transform={`rotate(${angle} ${x} ${y})`}
                />
              ))}
              <circle cx={x} cy={y} r="1.6" fill="#B0506A" />
            </g>
          ))}
        </svg>

        {/* drifting petals */}
        {[
          [18, 42, 30],
          [80, 18, -20],
          [70, 66, 45],
          [26, 75, -35],
          [88, 80, 15],
        ].map(([left, top, rotate], index) => (
          <span
            key={index}
            className="fx absolute animate-float rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#EFB3C0]/60"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${5 + (index % 3)}px`,
              height: `${8 + (index % 3)}px`,
              transform: `rotate(${rotate}deg)`,
              animationDelay: `${index * 1.3}s`,
              animationDuration: `${7 + index}s`,
            }}
          />
        ))}
      </div>

      <div data-wish-content className="relative z-10 flex min-h-full flex-col items-center justify-center px-[14%] py-[15%] text-center">
        <span className="flex items-center gap-2 text-[#B0506A]">
          <SparkleIcon className="h-3 w-3" />
          <span className="wish-label uppercase tracking-[0.3em]">{occasionLabel}</span>
          <SparkleIcon className="h-3 w-3" />
        </span>

        <p className="wish-small mt-7 font-display italic text-[#8A5E6C]">a little bloom for</p>

        <h1 className="wish-name mt-2 font-display font-medium text-[#3A2630]">{recipient}</h1>

        <div className="mt-5 h-px w-16 bg-[#C2607C]/40" />

        <h2 className="wish-heading mt-5 font-display italic text-[#8A3F57]">{heading}</h2>

        <Message text={message} className="mt-6 max-w-[32ch] text-[#4C3640]" />

        <div className="mt-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-[3px] border border-[#B0506A]/50 bg-[#C2607C] text-[#FDF3F4]">
            <span className="font-display text-base font-semibold leading-none">
              {(sender || recipient || 'W').slice(0, 1).toUpperCase()}
            </span>
          </span>
          <span className="h-11 w-px bg-[#C2607C]/25" />
          <div className="text-left">
            <p className="text-[0.58rem] uppercase tracking-[0.24em] text-[#9A6B78]">with love,</p>
            <SenderLine className="mt-0.5 font-display italic text-[#6B3A4A]" name={sender} prefix="" />
          </div>
        </div>

        {relationship && (
          <p className="wish-label mt-5 uppercase tracking-[0.24em] text-[#9A6B78]">
            for my {relationship.toLowerCase()}
          </p>
        )}
      </div>
    </div>
  )
}
