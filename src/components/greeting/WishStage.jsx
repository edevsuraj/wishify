import { Suspense, useEffect, useState } from 'react'
import CoverScreen from './CoverScreen.jsx'
import GreetingFrame from './GreetingFrame.jsx'

/** Keeps the cover interaction while rendering the greeting without motion. */
export default function WishStage({
  wish,
  autoOpen = false,
  onOpenedChange,
  className = '',
}) {
  const [opened, setOpened] = useState(autoOpen)

  useEffect(() => {
    setOpened(autoOpen)
  }, [autoOpen])

  useEffect(() => {
    onOpenedChange?.(opened)
  }, [opened, onOpenedChange])

  return (
    <div
      data-motion="off"
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      {!opened && <CoverScreen wish={wish} onOpen={() => setOpened(true)} />}

      {opened && (
        <div id="wish-details" className="absolute inset-0">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center text-sm text-taupe" role="status">
                Loading greeting…
              </div>
            }
          >
            <GreetingFrame wish={wish} />
          </Suspense>
        </div>
      )}
    </div>
  )
}
