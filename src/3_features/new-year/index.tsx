import { useId, type ComponentProps } from "react";
import { Logotype as BaseLogo } from "@shared/ui/logotype";
import { isNewYear } from "./season";
import "./styles.css";

export { DailyGift } from "./daily-gift";

const enabled = isNewYear(new Date());

export function Logotype(props: ComponentProps<typeof BaseLogo>) {
  if (!enabled) return <BaseLogo {...props} />;

  return (
    <div className="relative">
      <BaseLogo {...props} />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[7px] -left-[6px]"
        width="26"
        height="19"
        viewBox="0 0 26 19"
      >
        <path fill="#cd3046" d="M5 14Q3 -1 13 1Q20 2 24 11L17 7L7 15Z" />
        <path fill="#f04952" d="M6 13Q5 1 12 1Q16 1 19 8Z" />
        <g fill="#fffafa" stroke="#b8c5d5" strokeWidth=".7">
          <path d="M4 13Q9 8 18 6C21 5 22 10 19 11Q12 12 7 17C4 19 1 15 4 13Z" />
          <circle cx="23" cy="11" r="2.6" />
        </g>
      </svg>
    </div>
  );
}

export function Garland() {
  const patternId = useId();
  if (!enabled) return null;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -left-2 -top-2 h-2 w-[calc(100%+1rem)]"
    >
      <defs>
        <pattern
          id={patternId}
          width="240"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0.5Q60 8 120 0.5Q180 8 240 0.5"
            fill="none"
            stroke="currentColor"
            opacity=".32"
          />
          <circle cx="20" cy="4" r="2" fill="#dc5260" />
          <circle cx="60" cy="5.5" r="2.3" fill="#efb342" />
          <circle cx="100" cy="4" r="2" fill="#33ad91" />
          <circle cx="140" cy="4" r="2" fill="#efb342" />
          <circle cx="180" cy="5.5" r="2.3" fill="#dc5260" />
          <circle cx="220" cy="4" r="2" fill="#33ad91" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function Snowfall() {
  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="new-year-snow fixed z-[9]">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${2 + ((i * 37) % 97)}%`,
            animationDuration: `${18 + ((i * 7) % 13)}s`,
            animationDelay: `-${i * 5 + 2}s`,
          }}
        />
      ))}
    </div>
  );
}
