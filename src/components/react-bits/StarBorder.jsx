/** Static border wrapper. */
export default function StarBorder({
  children,
  className = '',
  innerClassName = '',
  as: Tag = 'span',
  radius = 'rounded-full',
}) {
  return (
    <Tag className={`relative inline-flex overflow-hidden ${radius} p-[1.5px] ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 border border-white/50" />
      <span className={`relative z-10 inline-flex w-full items-center justify-center ${radius} ${innerClassName}`}>
        {children}
      </span>
    </Tag>
  )
}
