import { useEffect, useLayoutEffect, useRef } from 'react'
import { getTemplateComponent } from '../../templates/index.js'

/**
 * Single rendering surface shared by the live preview and the real greeting,
 * so what the creator sees is exactly what the recipient gets.
 */
export default function GreetingFrame({ wish, className = '' }) {
  const Template = getTemplateComponent(wish.template)
  const frameRef = useRef(null)

  useLayoutEffect(() => {
    const content = frameRef.current?.querySelector('[data-wish-content]')
    const message = frameRef.current?.querySelector('.wish-message')
    if (!content || !message) return undefined

    // A long message is not the only thing that can outgrow a shared card.
    // Handmade and postcard layouts have a printed card inside them, and that
    // card can overflow the viewport even when the message itself still fits.
    // Start from the natural layout, then switch on the adaptive treatment if
    // either the message or the whole content area is too tall.
    content.removeAttribute('data-message-overflow')

    const updateScrollState = () => {
      if (message.scrollHeight <= message.clientHeight + 1) {
        delete message.dataset.messageScroll
        return
      }

      const atEnd = message.scrollTop + message.clientHeight >= message.scrollHeight - 2
      message.dataset.messageScroll = atEnd
        ? 'end'
        : message.scrollTop > 1
          ? 'middle'
          : 'start'
    }

    const updateMessageLayout = () => {
      const messageOverflows = message.scrollHeight > message.clientHeight + 1
      const contentOverflows = content.scrollHeight > content.clientHeight + 1
      if (messageOverflows || contentOverflows) {
        content.dataset.messageOverflow = 'true'
      }
      updateScrollState()
    }

    updateMessageLayout()
    message.addEventListener('scroll', updateScrollState, { passive: true })
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateMessageLayout)
    observer?.observe(message)
    observer?.observe(content)
    if (!observer) window.addEventListener('resize', updateMessageLayout)

    return () => {
      message.removeEventListener('scroll', updateScrollState)
      observer?.disconnect()
      if (!observer) window.removeEventListener('resize', updateMessageLayout)
    }
  }, [wish])

  useEffect(() => {
    const message = frameRef.current?.querySelector('.wish-message')
    if (!message) return undefined

    const resetScroll = () => {
      message.scrollTop = 0
      if (message.dataset.messageScroll) {
        message.dataset.messageScroll = 'start'
      }
    }
    const frame = window.requestAnimationFrame(resetScroll)
    resetScroll()

    return () => window.cancelAnimationFrame(frame)
  }, [wish])

  return (
    <div
      ref={frameRef}
      className={`relative h-full w-full ${className}`}
      data-motion="off"
      data-template={wish.template}
    >
      <Template wish={wish} />
    </div>
  )
}
