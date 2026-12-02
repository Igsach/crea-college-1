interface CrestLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export function CrestLogo({ variant = 'dark', showTagline = false }: CrestLogoProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#102544]';
  const subColor = variant === 'light' ? 'text-[#C6A15B]' : 'text-[#234F85]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 10H52V32C52 45 41.5 53.5 32 57C22.5 53.5 12 45 12 32V10Z"
          fill={variant === 'light' ? '#17345E' : '#102544'}
          stroke="#C6A15B"
          strokeWidth="2.5"
        />
        <path
          d="M32 18L43 24V31.5C43 38.8 37.8 44.5 32 46.5C26.2 44.5 21 38.8 21 31.5V24L32 18Z"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          fill="none"
        />
        <path d="M26 32H38M32 25.5V38.5" stroke="#C6A15B" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`text-lg sm:text-xl font-extrabold tracking-tight ${titleColor}`}>
          CREA COLLEGE
        </span>
        <span className={`text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase mt-1 ${subColor}`}>
          {showTagline ? 'Est. 1998 • Autonomous Institution' : 'Autonomous • NAAC A+'}
        </span>
      </div>
    </div>
  );
}
