import { useEffect, useId, useRef, useState } from "react";
import { isNewYear } from "./season";

const code = "2027";
const balls = [
  { radius: 34, height: 0 },
  { radius: 26, height: 57 },
  { radius: 21, height: 102 },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Вторая половина пути зеркально повторяет сборку.
function position(i: number, time: number, distance: number) {
  const { radius, height } = balls[i];
  const remaining = Math.min(time, 8 - time);
  const direction = time < 4 ? -1 : 1;
  const progress = clamp((remaining - i * 0.53) / 2);
  const x = direction * distance * (1 - progress);
  const jump = height
    ? clamp(1 - Math.abs(x) / Math.max(105, distance * 0.32))
    : 0;
  const y = -radius - height * jump - 4 * 52 * jump * (1 - jump);
  return `translate(${x} ${y}) rotate(${(x / radius) * (180 / Math.PI)})`;
}

export function Snowman() {
  const [playing, setPlaying] = useState(false);
  const scene = useRef<SVGSVGElement>(null);
  const id = useId();

  useEffect(() => {
    let keys: { digit: string; time: number }[] = [];
    function start() {
      if (isNewYear(new Date())) setPlaying(true);
    }
    function onKey(event: KeyboardEvent) {
      if (event.repeat) return;
      const target = event.target;
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.isComposing ||
        (target instanceof HTMLElement &&
          (target.isContentEditable ||
            target.closest(
              "input, textarea, select, [role=textbox], [role=gridcell]",
            ))) ||
        !code.includes(event.key)
      ) {
        keys = [];
        return;
      }
      keys.push({ digit: event.key, time: event.timeStamp });
      keys = keys.slice(-code.length);
      if (
        keys.map((k) => k.digit).join("") === code &&
        event.timeStamp - keys[0].time <= 3000
      ) {
        keys = [];
        start();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("new-year-snowman", start);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("new-year-snowman", start);
    };
  }, []);

  useEffect(() => {
    const svg = scene.current;
    if (!svg) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const body = svg.querySelectorAll("[data-ball]");
    const details = svg.querySelector("[data-details]")!;
    const arm = svg.querySelector("[data-arm]")!;
    const start = performance.now();
    let frame: number;
    function draw(now: number) {
      const elapsed = (now - start) / 1000;
      if (elapsed >= (reduced ? 3 : 8)) {
        setPlaying(false);
        return;
      }
      const time = reduced ? 4 : elapsed;
      const distance = Math.max(260, window.innerWidth / 2 + 40);
      body.forEach((ball, i) =>
        ball.setAttribute("transform", position(i, time, distance)),
      );
      details.setAttribute(
        "opacity",
        String(clamp((Math.min(time, 8 - time) - 3.06) * 5)),
      );
      arm.setAttribute(
        "transform",
        `rotate(${16 * Math.sin(time * Math.PI * 4)} 21 -83)`,
      );
      frame = requestAnimationFrame(draw);
    }
    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  if (!playing) return null;
  return (
    <svg
      ref={scene}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] h-[210px] w-full"
    >
      <defs>
        <radialGradient id={id} cx="35%" cy="24%" r="80%">
          <stop stopColor="white" />
          <stop offset=".65" stopColor="#e9f7ff" />
          <stop offset="1" stopColor="#a4c6df" />
        </radialGradient>
      </defs>
      <g style={{ transform: "translate(50%, 198px)" }}>
        {balls.map(({ radius }) => (
          <g data-ball="" key={radius}>
            <circle r={radius} fill={`url(#${id})`} stroke="#89afcd" />
            <circle cx={radius * 0.6} cy={radius * 0.32} r="2" fill="#b0d1ea" />
            <circle
              cx={-radius * 0.56}
              cy={radius * 0.26}
              r="1.5"
              fill="#b0d1ea"
            />
          </g>
        ))}
        <g data-details="" opacity="0" fill="#19304a">
          <g stroke="#75462d" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M-23 -82l-29 -14m11 5 -3 -12" />
            <path data-arm="" d="M23 -83l26 -29m-9 10 13 -1m-13 1 -1 -12" />
          </g>
          <circle cy="-85" r="3.5" />
          <circle cy="-71" r="3.5" />
          <circle cx="-7" cy="-127" r="2.4" />
          <circle cx="7" cy="-127" r="2.4" />
          <path fill="#f88528" d="M0 -124l18 5 -18 1q-4 -3 0 -6" />
          <path
            fill="none"
            stroke="#19304a"
            strokeWidth="2"
            strokeLinecap="round"
            d="M-6 -115q6 5 12 0"
          />
          <path fill="#bd203e" d="M-14 -105l-11 30 12 3 6 -31Z" />
          <path
            fill="none"
            stroke="#e93b50"
            strokeWidth="10"
            strokeLinecap="round"
            d="M-17 -106q17 6 34 0"
          />
          <g transform="rotate(-8 0 -140)">
            <rect x="-16" y="-166" width="32" height="28" rx="4" />
            <path fill="#e93b50" d="M-16 -150h32v8h-32z" />
            <rect x="-24" y="-143" width="48" height="7" rx="3" />
          </g>
        </g>
      </g>
    </svg>
  );
}
