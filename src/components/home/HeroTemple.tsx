interface RoofProps {
  idPrefix: string;
  tier: number;
  y: number;
  width: number;
  height: number;
}

function Roof({ idPrefix, tier, y, width, height }: RoofProps) {
  const center = 120;
  const left = center - width / 2;
  const right = center + width / 2;
  const bottom = y + height;
  const shape = `M${left - 5} ${bottom - 12} Q${left + 8} ${bottom - 3} ${left + width * 0.23} ${bottom - 17} Q${center - width * 0.15} ${y + height * 0.3} ${center - 7} ${y} L${center + 7} ${y} Q${center + width * 0.15} ${y + height * 0.3} ${right - width * 0.23} ${bottom - 17} Q${right - 8} ${bottom - 3} ${right + 5} ${bottom - 12} Q${right - 1} ${bottom + 2} ${center} ${bottom + 4} Q${left + 1} ${bottom + 2} ${left - 5} ${bottom - 12}Z`;
  const clip = `${idPrefix}-roof-${tier}`;

  return (
    <g>
      <defs>
        <clipPath id={clip}><path d={shape} /></clipPath>
      </defs>
      <path d={shape} fill="#10060b" stroke="#59101d" strokeWidth="1.3" />
      <g clipPath={`url(#${clip})`} fill="none" stroke="#54202b" strokeWidth="0.8" opacity="0.72">
        {Array.from({ length: 19 }, (_, index) => {
          const end = left + width * index / 18;
          const start = center + (end - center) * 0.1;
          return <path key={index} d={`M${start} ${y + 2} Q${center + (end - center) * 0.48} ${y + height * 0.62} ${end} ${bottom + 2}`} />;
        })}
        {[0.38, 0.56, 0.72, 0.87].map((fraction) => (
          <path key={fraction} d={`M${left - 6} ${y + height * fraction - 5} Q${center} ${y + height * fraction + 11} ${right + 6} ${y + height * fraction - 5}`} />
        ))}
      </g>
      <path d={`M${left - 5} ${bottom - 12} Q${center} ${bottom + 11} ${right + 5} ${bottom - 12}`} fill="none" stroke="#772030" strokeWidth="1.25" opacity="0.7" />
      <path d={`M${center - 9} ${y + 1} Q${center} ${y - 3} ${center + 9} ${y + 1}`} fill="none" stroke="#5d1926" strokeWidth="2.2" />
    </g>
  );
}

function Floor({ y, width, height, bays }: { y: number; width: number; height: number; bays: number }) {
  const left = 120 - width / 2;
  const bay = width / bays;
  return (
    <g>
      <rect x={left} y={y} width={width} height={height} fill="#10060a" stroke="#40101a" />
      {Array.from({ length: bays }, (_, index) => {
        const x = left + index * bay;
        return (
          <g key={index}>
            <rect x={x + 3} y={y + 6} width={bay - 6} height={height - 14} fill={index % 3 === 0 ? "#43101b" : "#240a13"} />
            <path d={`M${x + bay / 2} ${y + 6}v${height - 14} M${x + 3} ${y + height * 0.48}h${bay - 6}`} stroke="#10060a" strokeWidth="1.8" />
            <rect x={x} y={y} width="3.5" height={height} fill="#17070d" stroke="#4c1521" strokeWidth="0.7" />
          </g>
        );
      })}
      <path d={`M${left - 6} ${y + height - 6}h${width + 12} M${left - 8} ${y + height}h${width + 16}`} stroke="#32101a" strokeWidth="3" />
      <path d={`M${left - 7} ${y + height - 12}h${width + 14}`} stroke="#641a28" strokeWidth="1" opacity="0.8" />
    </g>
  );
}

export function HeroTemple({ className, idPrefix = "hero" }: { className?: string; idPrefix?: string }) {
  return (
    <svg viewBox="0 0 240 390" aria-hidden="true" focusable="false" className={className}>
      <g fill="#0b0508" stroke="#351019" strokeWidth="1.2">
        <path d="M28 344h184l7 10H21z M18 355h204l6 10H12z M9 366h222l6 12H3z M0 379h240v11H0z" />
      </g>
      <Floor y={258} width={164} height={91} bays={7} />
      <Roof idPrefix={idPrefix} tier={3} y={220} width={222} height={51} />
      <Floor y={172} width={116} height={56} bays={5} />
      <Roof idPrefix={idPrefix} tier={2} y={136} width={166} height={47} />
      <Floor y={99} width={72} height={46} bays={3} />
      <Roof idPrefix={idPrefix} tier={1} y={58} width={112} height={50} />
      <g fill="none" stroke="#4f1722" strokeLinecap="round">
        <path d="M120 5v54" strokeWidth="2.2" />
        {[18, 26, 34, 42, 50].map((y, index) => (
          <path key={y} d={`M${117 - index * 0.7} ${y}q${3 + index * 0.7} 3 ${6 + index * 1.4} 0`} strokeWidth="1.5" />
        ))}
      </g>
      <circle cx="120" cy="11" r="2.5" fill="#671b29" />
    </svg>
  );
}
