export default function Logo({ name }: { name: string }) {
  return (
    <>
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" aria-hidden="true">
        <path
          d="M8 24V8L24 24V8"
          fill="none"
          stroke="#b9ea24"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="24" r="4" fill="#b9ea24" />
        <circle cx="24" cy="8" r="4.5" fill="#b9ea24" stroke="#b9ea24" strokeWidth="2" />
      </svg>
      <span className="max-w-36 truncate text-base font-bold text-ink sm:max-w-none sm:text-lg">{name}</span>
    </>
  );
}