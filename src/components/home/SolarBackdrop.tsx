import Image from "next/image";

const CROWS = [
  [43, 20, -28, 0.82], [60, 18, 12, 0.7], [72, 25, -15, 0.65],
  [53, 35, -35, 1.02], [36, 39, 18, 0.82], [24, 47, -30, 0.78],
  [19, 60, 22, 0.65], [111, 18, 18, 0.85], [127, 25, -25, 0.78],
  [141, 34, 20, 0.85], [153, 45, -16, 0.9], [161, 56, 22, 0.68],
  [162, 74, 12, 0.88], [155, 84, -30, 0.7], [164, 98, -12, 0.95],
  [166, 110, 22, 0.8], [157, 132, -25, 0.96], [146, 142, 15, 0.78],
  [137, 151, -10, 0.82], [123, 158, 25, 0.7], [52, 141, 25, 0.75],
  [61, 151, -15, 0.7], [48, 131, -24, 0.75], [32, 108, 15, 0.65],
  [24, 91, -18, 0.75],
] as const;

/** The crimson print and ink emblem sit behind the portrait. */
export function SolarBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 animate-solar-spin motion-reduce:animate-none">
      <div className="absolute -inset-[15%] rounded-full bg-[radial-gradient(circle,rgba(191,0,12,0.24)_38%,rgba(185,0,12,0.13)_57%,transparent_72%)]" />
      <div className="absolute inset-0 animate-red-moon motion-reduce:animate-none">
        <div className="absolute inset-[2%] overflow-hidden rounded-full bg-[#b90808] shadow-[0_0_36px_rgba(205,0,12,0.28)]">
          <Image
            src="/images/solar-ink-red.webp"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 640px) 380px, (max-width: 1024px) 480px, 590px"
            className="object-cover"
          />
        </div>
        <svg
          viewBox="0 0 180 180"
          className="absolute inset-0 h-full w-full overflow-visible"
          focusable="false"
        >
          <defs>
            <clipPath id="crimson-disc-clip">
              <circle cx="90" cy="90" r="86.5" />
            </clipPath>
            <g id="crimson-crow-a">
              <path d="M-0.7 0 Q-2.6-2.7-5.1-3.2 L-3.5-1.5-4.1-1.8 Q-2.5.3-1.1.7 L-2.1 2.2-.1 1.4 1 2.1 1.2.8 Q2.7-.1 4.8-3.5 L3.1-2.2 3.7-3.5 Q1.1-2.6.4-.6 Q.1-1.5-.5-1.4 L-1.3-1.1Z" />
            </g>
            <g id="crimson-crow-b">
              <path d="M-1 0 Q-2.1-1.8-4.3-4.1 L-3.6-1.9-4.4-2.4 Q-3.2.3-1.2.8 L-2 2.4 0 1.4 1.2 2 1.1.6 Q3.5-.5 4.3-2.4 L2.5-1.6 3.3-2.8 Q1.4-2 .4-.6 L-.1-1.4-.9-1.1Z" />
            </g>
          </defs>
          <g clipPath="url(#crimson-disc-clip)" fill="#120707">
            <path
              d="M84 27 C119 27 148 52 153 85 C159 120 134 149 100 154 C66 160 33 136 27 101 C20 66 46 33 84 27Z"
              fill="none"
              stroke="#120707"
              strokeWidth="3.1"
            />
            <circle cx="84" cy="27" r="4.7" />
            <circle cx="145" cy="120" r="5" />
            <circle cx="36" cy="120" r="4.6" />
            <path
              fillRule="evenodd"
              d="M16 45 C32 59 44 65 59 61 C84 55 119 50 170 58 C146 61 134 71 128 86 C123 105 118 124 105 140 C94 152 82 160 74 169 C83 145 79 130 66 120 C45 106 27 82 16 45Z M108 92 A18 18 0 1 0 72 92 A18 18 0 1 0 108 92Z"
            />
            <g className="animate-solar-crows motion-reduce:animate-none">
              {CROWS.map(([x, y, rotation, scale], index) => (
                <use
                  key={`${x}-${y}`}
                  href={index % 3 === 0 ? "#crimson-crow-b" : "#crimson-crow-a"}
                  transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
                />
              ))}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
