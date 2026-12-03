import { useEffect, useLayoutEffect, useRef } from 'react'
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

  useLayoutEffect(() => {
    const content = frameRef.current?.querySelector('[data-wish-content]')
    const message = frameRef.current?.querySelector('.wish-message')
    if (!content || !message) return undefined

    const updateMessageLayout = () => {
      if (message.scrollHeight > message.clientHeight + 1) {
        content.dataset.messageOverflow = 'true'
      } else {
        content.removeAttribute('data-message-overflow')
      }
    }

    updateMessageLayout()
    const observer = new ResizeObserver(updateMessageLayout)
    observer.observe(message)

    return () => observer.disconnect()
  }, [wish])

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
