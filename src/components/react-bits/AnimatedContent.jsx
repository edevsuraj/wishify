/**
 * Lightweight wrapper retained for the existing home section structure.
 */
export default function AnimatedContent({
  children,
  className = '',
  as = 'div',
}) {
  const Tag = as

  return <Tag className={className}>{children}</Tag>
}
