export default function Select({
  value,
  onChange,
  ariaLabel,
  className = '',
  children,
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
        className="h-10 w-full pl-3 pr-8 appearance-none bg-[#0c0c0d] border border-[#242427] rounded-sm text-xs font-medium text-zinc-200 cursor-pointer outline-none focus-visible:outline focus-visible:outline-[#e5484d]"
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7d7d85]"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M4 6l4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}