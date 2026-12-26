import "./CoffeeTable.css";

/* The home page still life. Tapping the cup is the hidden way in. */
export default function CoffeeTable({ onCupClick }) {
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCupClick();
    }
  };

  return (
    <svg className="table-scene" viewBox="0 0 640 430" role="group" aria-label="A coffee table with a hot coffee and a lit cigarette">
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6526" />
          <stop offset="0.35" stopColor="#f1d38a" />
          <stop offset="0.65" stopColor="#b8893b" />
          <stop offset="1" stopColor="#7a5720" />
        </linearGradient>
        <radialGradient id="marble" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fbf7f0" />
          <stop offset="1" stopColor="#cfc5b8" />
        </radialGradient>
        <linearGradient id="china" x1="0" x2="1">
          <stop offset="0" stopColor="#d9d6d2" />
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9b4ae" />
        </linearGradient>
        <filter id="soft" x="-100%" y="-50%" width="300%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <ellipse cx="330" cy="400" rx="280" ry="24" fill="#000" opacity="0.45" filter="url(#soft)" />

      {/* small nesting table */}
      <g stroke="url(#gold)" strokeWidth="8" fill="none">
        <ellipse cx="505" cy="382" rx="88" ry="24" />
        <path d="M420 288 V382 M590 288 V382" />
      </g>
      <ellipse cx="505" cy="293" rx="112" ry="36" fill="#a9844a" />
      <ellipse cx="505" cy="286" rx="112" ry="36" fill="url(#marble)" />
      {/* notebook */}
      <path d="M463 272 L532 266 L550 291 L479 299 Z" fill="#2b211c" />
      <path d="M479 299 L550 291 V297 L479 305 Z" fill="#e9dfcd" />
      <path d="M489 280 L523 277" stroke="#d09a5b" strokeWidth="3" />

      {/* main table */}
      <g stroke="url(#gold)" strokeWidth="10" fill="none">
        <ellipse cx="260" cy="380" rx="150" ry="34" />
        <path d="M112 250 V380 M408 250 V380" />
      </g>
      <ellipse cx="260" cy="252" rx="205" ry="70" fill="#a9844a" />
      <ellipse cx="260" cy="242" rx="205" ry="70" fill="url(#marble)" />
      <g stroke="#a89d90" strokeWidth="1.2" fill="none" opacity="0.45">
        <path d="M80 225 C140 240 150 275 230 282 S300 305 330 308" />
        <path d="M250 175 C290 195 340 185 380 212 S430 225 458 232" />
      </g>

      {/* coffee: the hidden button */}
      <g className="cup" role="button" tabIndex="0" aria-label="Cup of coffee" onClick={onCupClick} onKeyDown={onKey}>
        <ellipse cx="180" cy="262" rx="78" ry="23" fill="#000" opacity="0.14" />
        <ellipse cx="174" cy="254" rx="76" ry="23" fill="#c4bfb8" />
        <ellipse cx="174" cy="250" rx="76" ry="23" fill="url(#china)" />
        <ellipse cx="174" cy="250" rx="42" ry="11" fill="#d5d1cc" />
        <path d="M216 195 C252 182 258 226 209 232" fill="none" stroke="#d3cfca" strokeWidth="9" strokeLinecap="round" />
        <path d="M126 186 C128 224 146 250 160 253 H190 C204 250 221 224 222 186 Z" fill="url(#china)" />
        <ellipse cx="174" cy="186" rx="48" ry="14" fill="#fff" />
        <ellipse cx="174" cy="187" rx="42" ry="10.5" fill="#4a2a17" />
        <ellipse cx="166" cy="186" rx="22" ry="4.5" fill="#8a5a33" opacity="0.8" />
      </g>
      <g className="steam-lines" filter="url(#soft)">
        <path d="M158 176 C140 148 178 132 158 100 S168 62 160 44" />
        <path d="M176 178 C196 150 160 128 180 98 S170 60 186 32" />
        <path d="M194 176 C180 154 212 136 194 112 S204 82 198 66" />
      </g>

      {/* ashtray */}
      <ellipse cx="348" cy="272" rx="78" ry="30" fill="#000" opacity="0.16" />
      <path d="M272 250 v12 c0 18 34 31 74 31 s74 -13 74 -31 v-12 Z" fill="#6f7470" />
      <ellipse cx="346" cy="250" rx="74" ry="30" fill="#9aa09b" />
      <ellipse cx="346" cy="252" rx="54" ry="20" fill="#5b5f5c" />
      <ellipse cx="344" cy="257" rx="42" ry="12" fill="#3d3a37" />
      <g fill="#b7b2aa">
        <circle cx="322" cy="257" r="2.5" />
        <circle cx="341" cy="263" r="1.8" />
        <circle cx="366" cy="255" r="2.2" />
        <circle cx="353" cy="260" r="1.4" />
      </g>
      {/* cigarette: ember end over the bowl, filter resting past the rim */}
      <path d="M338 246 L392 264" stroke="#f4f0e8" strokeWidth="9" />
      <path d="M392 264 L420 273.3" stroke="#d08a3c" strokeWidth="9" />
      <path d="M338 246 L330 243.3" stroke="#8d8a86" strokeWidth="8" />
      <circle className="ember" cx="338" cy="246" r="4.5" fill="#ff6a2a" />
      <g className="smoke-lines">
        <path d="M331 238 C318 212 348 196 334 168 S350 128 336 104 S346 70 340 52" />
        <path d="M333 238 C346 214 320 190 344 166 S332 126 358 98 S352 72 368 54" />
      </g>

      {/* lighter, lying by the ashtray */}
      <g transform="rotate(-24 270 288)">
        <rect x="245" y="281" width="52" height="15" rx="3" fill="#1d1a19" />
        <rect x="262" y="281" width="18" height="15" fill="#a9322a" />
        <rect x="297" y="283" width="9" height="11" rx="1" fill="#a7a9a8" />
      </g>
    </svg>
  );
}
