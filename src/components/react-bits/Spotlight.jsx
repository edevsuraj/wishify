/**
 * Static wrapper retained for sections that use the former spotlight layout.
 */
export default function Spotlight({
  className = '',
  color = 'rgba(255, 255, 255, 0.55)',
  size = 620,
  children,
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(${size}px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${color}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  )
}
