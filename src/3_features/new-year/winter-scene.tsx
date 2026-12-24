import { useEffect, useId, useState } from "react";

export function WinterScene() {
  const id = useId();
  const [active, setActive] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setActive(false), 3000);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 420 150"
        className="block w-full text-background"
      >
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor="#102440" />
            <stop offset=".7" stopColor="#316482" />
            <stop offset="1" stopColor="#92bbcb" />
          </linearGradient>
          <g id={id + "-pine"}>
            <path d="M0 0 -12 30 -7 28 -19 50 -11 48 -24 72 24 72 11 48 19 50 7 28 12 30Z" />
            <path
              fill="#d9eff6"
              d="M0 0 -10 25 -3 20 1 23 5 18 9 23Z M-7 28 -18 48 -9 42 -5 43 0 36 -10 40Z M11 48 22 68 13 61 8 62 3 55 14 59Z"
            />
          </g>
          <path
            id={id + "-star"}
            d="M0 -6Q1 0 5 0Q1 0 0 6Q-1 0 -5 0Q-1 0 0 -6"
            fill="#ffe2a0"
          />
        </defs>
        <rect width="420" height="150" fill={`url(#${id})`} />
        {Array.from({ length: 48 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 73 + 12) % 420}
            cy={(i * i * 7 + 11) % 110}
            r={i % 3 === 0 ? 1.4 : 0.8}
            fill="white"
            opacity=".65"
          />
        ))}
        <path fill="#ffe7ad" d="M74 24a17 17 0 1 0 18 26A21 21 0 0 1 74 24" />
        <use href={`#${id}-star`} x="119" y="52" />
        <use href={`#${id}-star`} x="304" y="37" />
        <use href={`#${id}-star`} x="338" y="68" />
        <text
          x="210"
          y="76"
          textAnchor="middle"
          fill="#ffe7ad"
          fontFamily="Georgia, serif"
          fontSize="56"
          letterSpacing="3"
        >
          2027
        </text>
        <path
          fill="#97bbd1"
          d="M0 110 64 77 103 101 139 83 226 122 313 78 358 98 420 74V150H0Z"
        />
        <path fill="#d4e8f4" d="M0 95Q85 128 191 110T420 108V150H0Z" />
        <g fill="#255066">
          <use href={`#${id}-pine`} transform="translate(78 72) scale(.6)" />
          <use href={`#${id}-pine`} transform="translate(337 81) scale(.5)" />
        </g>
        <g transform="translate(254 87)">
          <path fill="#673f3b" d="M0 17 19 1 38 17V40H0Z" />
          <path
            stroke="#f4faff"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            d="M-4 18 19 0 42 18"
          />
          <path
            fill="#ffd47f"
            d="M12 17h6v6h-6zm8 0h6v6h-6zm-8 8h6v6h-6zm8 0h6v6h-6z"
          />
        </g>
        <g fill="#103849">
          <use href={`#${id}-pine`} transform="translate(14 31) scale(1.3)" />
          <use href={`#${id}-pine`} transform="translate(49 61)" />
          <use href={`#${id}-pine`} transform="translate(363 64)" />
          <use href={`#${id}-pine`} transform="translate(406 36) scale(1.3)" />
        </g>
        <path
          fill="currentColor"
          d="M0 109C116 161 164 112 248 122S340 139 420 110V150H0Z"
        />
      </svg>
      {active && (
        <button
          type="button"
          aria-label="2027"
          tabIndex={-1}
          className="absolute left-1/3 top-[15%] h-[42%] w-1/3 cursor-pointer"
          onClick={() => window.dispatchEvent(new Event("new-year-snowman"))}
        />
      )}
    </div>
  );
}
