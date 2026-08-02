export default function TechnicalGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04]">
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
          <pattern
            id="dots"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="url(#dots)" />
        <circle
          cx="85%"
          cy="30%"
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <circle
          cx="85%"
          cy="30%"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
          strokeDasharray="4 4"
        />
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="currentColor"
          strokeWidth="0.3"
          strokeDasharray="8 8"
        />
        <line
          x1="20%"
          y1="0"
          x2="20%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="0.3"
          strokeDasharray="8 8"
        />
      </svg>
    </div>
  );
}
