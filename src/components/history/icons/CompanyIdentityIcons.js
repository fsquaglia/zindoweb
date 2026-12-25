const Svg1 = () => {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Silueta exterior del faro estilo vintage/custom */}
      <path
        d="M30 40 C30 20, 70 20, 70 40 C70 65, 30 65, 30 40 Z"
        className="text-slate-700"
      />
      <path d="M35 62 L25 80" className="text-slate-700" />
      <path d="M65 62 L75 80" className="text-slate-700" />
      <path d="M45 22 L55 22" className="text-slate-700" />
      {/* Haz de luz encendido (El toque de color violeta/gris de la referencia) */}
      <circle
        cx="50"
        cy="42"
        r="10"
        className="text-slate-400"
        strokeWidth="2"
      />
      <line
        x1="20"
        y1="25"
        x2="10"
        y2="15"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      <line
        x1="15"
        y1="42"
        x2="2"
        y2="42"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      <line
        x1="20"
        y1="60"
        x2="10"
        y2="70"
        className="text-slate-400/70"
        strokeWidth="2"
      />
    </svg>
  );
};

const Svg2 = () => {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Arco del tacómetro/velocímetro */}
      <path
        d="M20 75 A 38 38 0 1 1 80 75"
        className="text-slate-700"
        strokeDasharray="2 2"
      />
      <path d="M25 70 A 32 32 0 1 1 75 70" className="text-slate-700" />
      {/* Aguja apuntando al futuro/alta velocidad */}
      <line
        x1="50"
        y1="65"
        x2="72"
        y2="35"
        className="text-slate-700"
        strokeWidth="3"
      />
      <circle
        cx="50"
        cy="65"
        r="5"
        className="text-slate-700"
        fill="currentColor"
      />
      {/* Destellos de visión/enfoque */}
      <line
        x1="50"
        y1="12"
        x2="50"
        y2="2"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      <line
        x1="78"
        y1="24"
        x2="86"
        y2="18"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      <line
        x1="22"
        y1="24"
        x2="14"
        y2="18"
        className="text-slate-400/70"
        strokeWidth="2"
      />
    </svg>
  );
};

const Svg3 = () => {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Manubrio / Puños de la moto (Simetría de manos de tu dibujo) */}
      <path
        d="M10 50 L35 50 L45 58 L55 58 L65 50 L90 50"
        className="text-slate-700"
        strokeWidth="3"
      />
      {/* Puños texturados (Grips) */}
      <rect
        x="12"
        y="46"
        width="18"
        height="8"
        rx="2"
        className="text-slate-700"
        fill="white"
      />
      <rect
        x="70"
        y="46"
        width="18"
        height="8"
        rx="2"
        className="text-slate-700"
        fill="white"
      />
      {/* Los espejos retrovisores custodiando */}
      <path
        d="M30 46 L26 32 C26 32, 40 26, 40 32 Z"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      <path
        d="M70 46 L74 32 C74 32, 60 26, 60 32 Z"
        className="text-slate-400/70"
        strokeWidth="2"
      />
      {/* Centro de equilibrio */}
      <circle
        cx="50"
        cy="58"
        r="3"
        className="text-slate-700"
        fill="currentColor"
      />
    </svg>
  );
};

const Svg1Solid = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M30 40C30 20 70 20 70 40v10c0 12-9 20-20 20s-20-8-20-20z" />
    <path d="M35 64 25 80m40-16 10 16M45 22h10" strokeWidth="5" />
    <circle cx="50" cy="42" r="10" fill="#0f172a" strokeWidth="5" />
    <path d="m20 25-8-8M15 42H4m16 18-8 8" fill="none" strokeWidth="5" />
  </svg>
);

const Svg2Solid = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="none"
    stroke="currentColor"
    strokeWidth="7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 75A38 38 0 1 1 80 75" />
    <path d="M27 70A30 30 0 1 1 73 70" strokeWidth="5" />
    <path d="m50 65 22-30" strokeWidth="6" />
    <circle cx="50" cy="65" r="6" fill="currentColor" />
    <path d="M50 12V5M78 24l7-6M22 24l-7-6" strokeWidth="5" />
  </svg>
);

const Svg3Solid = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 50h25l10 8h10l10-8h25" fill="none" strokeWidth="7" />
    <rect x="12" y="45" width="18" height="10" rx="3" />
    <rect x="70" y="45" width="18" height="10" rx="3" />
    <path d="m30 45-4-13c7-5 14-4 17 1l-3 12zm40 0 4-13c-7-5-14-4-17 1l3 12z" />
    <circle cx="50" cy="58" r="4" />
  </svg>
);

const Svg1Color = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path
      d="M30 40C30 20 70 20 70 40v10c0 12-9 20-20 20s-20-8-20-20z"
      fill="#0c4a6e"
      stroke="#38bdf8"
      strokeWidth="3"
    />
    <path
      d="M35 64 25 80m40-16 10 16M45 22h10"
      stroke="#38bdf8"
      strokeWidth="3"
    />
    <circle
      cx="50"
      cy="42"
      r="10"
      fill="#fbbf24"
      stroke="#f8fafc"
      strokeWidth="3"
    />
    <path
      d="m20 25-8-8M15 42H4m16 18-8 8"
      stroke="#7dd3fc"
      strokeWidth="3"
    />
  </svg>
);

const Svg2Color = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path
      d="M20 75A38 38 0 1 1 80 75"
      stroke="#38bdf8"
      strokeWidth="5"
      strokeDasharray="2 2"
    />
    <path d="M25 70A32 32 0 1 1 75 70" stroke="#0ea5e9" strokeWidth="4" />
    <path d="m50 65 22-30" stroke="#fb923c" strokeWidth="4" />
    <circle cx="50" cy="65" r="5" fill="#fbbf24" />
    <path
      d="M50 12V3m28 21 8-6M22 24l-8-6"
      stroke="#7dd3fc"
      strokeWidth="3"
    />
  </svg>
);

const Svg3Color = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 50h25l10 8h10l10-8h25" stroke="#cbd5e1" strokeWidth="5" />
    <rect x="12" y="45" width="18" height="10" rx="3" fill="#0ea5e9" />
    <rect x="70" y="45" width="18" height="10" rx="3" fill="#0ea5e9" />
    <path
      d="m30 45-4-13c7-5 14-4 17 1l-3 12zm40 0 4-13c-7-5-14-4-17 1l3 12z"
      fill="#38bdf8"
      stroke="#7dd3fc"
      strokeWidth="2"
    />
    <circle cx="50" cy="58" r="4" fill="#fb923c" />
  </svg>
);

const iconGroups = [
  [Svg1, Svg2, Svg3],
  [Svg1Solid, Svg2Solid, Svg3Solid],
  [Svg1Color, Svg2Color, Svg3Color],
];

export default iconGroups;
