/**
 * Static gradient text, without a perpetual background-position animation.
 */
export default function GradientText({
  children,
  className = '',
  colors = '#D14A66, #E8607A, #E9A23B, #C99A3F, #D14A66',
}) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: `linear-gradient(100deg, ${colors})`,
        backgroundSize: '100% 100%',
      }}
    >
      {children}
    </span>
  )
}
