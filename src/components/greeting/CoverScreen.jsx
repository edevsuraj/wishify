import { useEffect, useRef } from 'react'
import { Heart } from 'lucide-react'
import { getTemplate } from '../../lib/templates.js'
import { getOccasion } from '../../lib/occasions.js'
import { wishCopy } from '../../templates/parts.jsx'

function Envelope({ accent, occasion }) {
  return (
    <div className="relative mx-auto w-[clamp(9.5rem,44cqw,15rem)]">
      <div
        className="relative aspect-[5/3.35] overflow-hidden rounded-[0.7rem]"
        style={{
          background: 'linear-gradient(155deg, #FFFDF8 0%, #F7EEDD 55%, #EFE1C9 100%)',
          boxShadow: '0 22px 50px -18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[62%]"
          style={{
            background: 'linear-gradient(170deg, #FAF3E5, #EADCC2)',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            borderBottom: '1px solid rgba(90,70,40,0.1)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[52%]"
          style={{
            background: 'linear-gradient(to right, rgba(120,90,50,0.09), transparent 80%)',
            clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-[52%]"
          style={{
            background: 'linear-gradient(to left, rgba(120,90,50,0.09), transparent 80%)',
            clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
          }}
        />
        <span
          className="absolute left-1/2 top-[52%] grid h-[27%] w-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, ${accent}, ${accent}cc 70%)`,
            boxShadow: '0 7px 16px -4px rgba(0,0,0,0.45), 0 0 0 2px rgba(255,250,240,0.55)',
          }}
        >
          {occasion ? (
            <span className="absolute inset-[9%] overflow-hidden rounded-full">
              <img
                src={occasion.image}
                alt=""
                className="h-full w-full object-cover"
                loading="eager"
              />
            </span>
          ) : (
            <Heart className="h-[48%] w-[48%] text-[#FFF6EC]" fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
          )}
        </span>
      </div>
    </div>
  )
}

/** The "opening the surprise" screen, shown before the greeting is revealed. */
export default function CoverScreen({ wish, onOpen }) {
  const copy = wishCopy(wish)
  const template = getTemplate(wish.template)
  const cover = template.cover
  const occasion = getOccasion(wish.occasion)
  const openRef = useRef(null)

  useEffect(() => {
    openRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div
      className="wish-canvas relative flex h-full w-full flex-col overflow-hidden"
      style={{ background: cover.bg, color: cover.ink }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(90% 65% at 50% 0%, rgba(255,255,255,0.16), transparent 62%), radial-gradient(80% 60% at 50% 110%, rgba(0,0,0,0.22), transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex min-h-full flex-col items-center justify-center px-[10%] py-[12%] text-center">
        {occasion && (
          <span
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-2 py-1 pr-3.5 text-[0.56rem] font-semibold uppercase tracking-[0.2em]"
            style={{
              borderColor: `${cover.accent}44`,
              background: 'rgba(255,255,255,0.16)',
              color: cover.muted,
            }}
          >
            {occasion.label}
          </span>
        )}

        <span
          className="wish-label uppercase"
          style={{ color: cover.muted, letterSpacing: '0.32em' }}
        >
          A little something for
        </span>

        <h1
          className="wish-name-sm mt-3 font-display font-medium"
          style={{ color: cover.ink }}
        >
          {copy.recipient}
        </h1>

        <p
          className="mt-2 text-[0.8em] font-medium"
          style={{ color: cover.muted }}
        >
          {copy.sender ? `from ${copy.sender}` : 'sent with love'}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onOpen}
            aria-label="Open your surprise"
            className="cursor-pointer rounded-full outline-offset-8"
          >
            <Envelope accent={cover.accent} occasion={occasion} />
          </button>
        </div>

        <button
          ref={openRef}
          type="button"
          onClick={onOpen}
          className="group relative mt-9 inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-[0.92rem] font-semibold shadow-[0_16px_34px_-16px_rgba(0,0,0,0.55)]"
          style={{ background: cover.button, color: cover.buttonText }}
        >
          <span className="relative">Open Your Surprise</span>
          <Heart
            className="relative h-4 w-4"
            fill="currentColor"
            aria-hidden="true"
          />
        </button>

        <p
          className="mt-3 text-[0.62rem] uppercase tracking-[0.24em]"
          style={{ color: cover.muted, opacity: 0.8 }}
        >
          or tap the envelope
        </p>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-1/2 focus:z-30 focus:-translate-x-1/2 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip intro
      </button>
    </div>
  )
}
