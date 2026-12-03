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
    const message = frameRef.current?.querySelector('.wish-message')
    if (!message) return undefined

    const resetScroll = () => {
      message.scrollTop = 0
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
