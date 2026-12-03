/**
 * Keep the original API while displaying the value immediately without a
 * frame-by-frame state update.
 */
export default function CountUp({ to = 0, className = '', suffix = '' }) {
  return <span className={className}>{to}{suffix}</span>
}
