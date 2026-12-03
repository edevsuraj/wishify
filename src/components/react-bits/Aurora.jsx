export default function Aurora({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute left-[4%] top-0 h-[34rem] w-[34rem] rounded-full bg-[#F6A6B2]/15" />
      <div className="absolute right-[2%] top-0 h-[30rem] w-[30rem] rounded-full bg-[#F2B45C]/10" />
    </div>
  )
}
