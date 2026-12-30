export default function RollText({ children, accentColor = 'text-[#D71921]' }) {
  return (
    <span className="relative inline-flex overflow-hidden align-middle leading-none">
      <span className="block transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 block translate-y-full transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 ${accentColor}`}
      >
        {children}
      </span>
    </span>
  );
}
