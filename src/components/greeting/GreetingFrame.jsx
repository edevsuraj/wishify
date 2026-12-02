import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { getTemplateComponent } from '../../templates/index.js'

/**
 * Single rendering surface shared by the live preview and the real greeting,
 * so what the creator sees is exactly what the recipient gets.
 */
export default function GreetingFrame({ wish, className = '' }) {
  const reduced = useReducedMotion()
  const Template = getTemplateComponent(wish.template)
  const setting = wish.animation || 'full'
  const motionMode = reduced || setting === 'none' ? 'off' : setting
  const frameRef = useRef(null)

  useEffect(() => {
    const canvas = frameRef.current?.querySelector('.wish-canvas')
    if (!canvas) return undefined

    // A long greeting turns the card into a scroll area. Start it at the top,
    // even if the browser tries to preserve the cover screen's scroll anchor.
    const resetScroll = () => {
      canvas.scrollTop = 0
    }
    const frame = window.requestAnimationFrame(resetScroll)
    resetScroll()

    return () => window.cancelAnimationFrame(frame)
  }, [wish])

  return (
    <div
      ref={frameRef}
      className={`relative h-full w-full ${className}`}
      data-motion={motionMode}
      data-template={wish.template}
    >
      <Template wish={wish} />
    </div>
  )
}
