import Link from "next/link";

export function Crest() {
  return (
    <svg
      viewBox="0 0 64 58"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
      aria-hidden="true"
      className="crest"
    >
      <path d="M32 51C22 38 22 18 32 3c10 15 10 35 0 48Z" />
      {[1, -1].map((sign) => (
        <g key={sign} transform={sign === 1 ? undefined : "translate(64 0) scale(-1 1)"}>
          <path d="M32 51C16 45 12 25 15 10c10 6 16 21 17 41Z" />
          <path d="M32 51C14 49 4 36 3 22c15 1 26 15 29 29Z" />
          <path d="M32 51C25 56 12 55 2 44c11-4 22 1 30 7Z" />
        </g>
      ))}
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Vireya Resort & Spa home">
      <Crest />
      <span>
        Vireya<small>Resort &amp; Spa</small>
      </span>
    </Link>
  );
}
