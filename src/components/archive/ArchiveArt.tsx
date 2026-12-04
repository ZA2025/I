type ArchiveArtProps = {
  index: number;
};

export default function ArchiveArt({
  index,
}: ArchiveArtProps) {
  const artwork = [
    <TescoArt key="tesco" />,
    <ByondArt key="byond" />,
    <PureArt key="pure" />,
    <CookiezArt key="cookiez" />,
  ];

  return (
    <div className="h-full w-full overflow-hidden">
      {artwork[index] ?? null}
    </div>
  );
}

/* ========================================
   01 / Tesco for Business
======================================== */

function TescoArt() {
  return (
    <svg
      viewBox="0 0 280 196"
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="280" height="196" fill="#dbe9fa" />
      
      <circle
        cx="140"
        cy="98"
        r="74"
        fill="none"
        stroke="#00539f"
        strokeDasharray="3 6"
        opacity=".5"
      />

      {/* Back gift card */}

      <g transform="translate(55 28) rotate(-12 80 50)">
        <rect
          x="3"
          y="5"
          width="160"
          height="100"
          rx="9"
          fill="#143a63"
        />

        <rect
          width="160"
          height="100"
          rx="9"
          fill="#00539f"
          stroke="#143a63"
        />

        <path
          d="M0 73Q50 30 160 58V100H0Z"
          fill="#327cbd"
        />

        <text
          x="14"
          y="25"
          fontSize="13"
          fontWeight="bold"
          fill="#ffffff"
        >
          A little more.
        </text>

        <text
          x="14"
          y="42"
          fontSize="11"
          fill="#ffffff"
        >
          A little thank you.
        </text>
      </g>

      {/* Front gift card */}

      <g transform="translate(65 76) rotate(9 80 50)">
        <rect
          x="4"
          y="6"
          width="160"
          height="94"
          rx="8"
          fill="#143a63"
          opacity=".25"
        />

        <rect
          width="160"
          height="94"
          rx="8"
          fill="#ffffff"
          stroke="#00539f"
        />

        <text
          x="80"
          y="39"
          textAnchor="middle"
          fontSize="30"
          fontWeight="900"
          letterSpacing="1"
          fill="#e52328"
        >
          TESCO
        </text>

        {[31, 51, 71, 91, 111].map((x) => (
          <path
            key={x}
            d={`M${x} 45h17l-4 4h-17Z`}
            fill="#00539f"
          />
        ))}

        <text
          x="80"
          y="65"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill="#00539f"
        >
          FOR BUSINESS
        </text>

        <text
          x="80"
          y="80"
          textAnchor="middle"
          fontSize="8"
          fill="#555555"
        >
          GIFT A LITTLE GOOD
        </text>
      </g>

      {/* Decorative sparkles */}

      <path
        d="M30 40v22M19 51h22M246 124v26M233 137h26"
        stroke="#00539f"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ========================================
   02 / bYond Card
======================================== */

function ByondArt() {
  return (
    <svg
      viewBox="0 0 280 196"
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="280" height="196" fill="#f52b6d" />

      <circle
        cx="62"
        cy="143"
        r="74"
        fill="#ff8caf"
      />

      <circle
        cx="252"
        cy="0"
        r="68"
        fill="#ce174e"
      />

      {/* Mobile phone */}

      <g transform="translate(39 9) rotate(-14 45 85)">
        <rect
          x="4"
          y="5"
          width="89"
          height="171"
          rx="14"
          fill="#a81546"
        />

        <rect
          width="89"
          height="171"
          rx="14"
          fill="#242424"
        />

        <rect
          x="5"
          y="6"
          width="79"
          height="159"
          rx="10"
          fill="#ffffff"
        />

        <rect
          x="32"
          y="10"
          width="25"
          height="5"
          rx="3"
          fill="#242424"
        />

        <text
          x="44"
          y="33"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="#e52664"
        >
          My bYond
        </text>

        {/* Account balance graphic */}

        <circle
          cx="44"
          cy="75"
          r="28"
          stroke="#e8e8e8"
          strokeWidth="5"
          fill="none"
        />

        <circle
          cx="44"
          cy="75"
          r="28"
          stroke="#6fc6ac"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="125 176"
          transform="rotate(-90 44 75)"
          fill="none"
        />

        <text
          x="44"
          y="72"
          textAnchor="middle"
          fontSize="6"
          fill="#666666"
        >
          BALANCE
        </text>

        <text
          x="44"
          y="85"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#242424"
        >
          £138
        </text>

        <rect
          x="14"
          y="118"
          width="61"
          height="14"
          rx="7"
          fill="#f52b6d"
        />

        <text
          x="44"
          y="127"
          textAnchor="middle"
          fontSize="6"
          fill="#ffffff"
        >
          My account
        </text>
      </g>

      {/* Brand typography */}

      <text
        x="147"
        y="67"
        fontSize="31"
        fontWeight="bold"
        letterSpacing="-2"
        fill="#ffffff"
      >
        bYond.
      </text>

      <text
        x="149"
        y="90"
        fontSize="15"
        fontWeight="bold"
        fill="#ffffff"
      >
        Make your
      </text>

      <text
        x="149"
        y="108"
        fontSize="15"
        fontWeight="bold"
        fill="#ffffff"
      >
        money go
      </text>

      <text
        x="149"
        y="126"
        fontSize="15"
        fontWeight="bold"
        fill="#ffffff"
      >
        further.
      </text>

      <path
        d="M155 150h85m-15-10 15 10-15 10"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/* ========================================
   03 / Pure Card
======================================== */

function PureArt() {
  const shoppingIcons = [
    [27, 35],
    [242, 35],
    [32, 153],
    [244, 153],
  ];

  return (
    <svg
      viewBox="0 0 280 196"
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="280" height="196" fill="#e8e3d9" />

      {/* Decorative shopping bags */}

      {shoppingIcons.map(([x, y], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(15)`}
          stroke="#b9a889"
          strokeWidth="1.5"
          fill="none"
        >
          <rect
            x="-12"
            y="-10"
            width="24"
            height="23"
            rx="3"
          />

          <path d="M-5-10v-5a5 5 0 0 1 10 0v5" />
        </g>
      ))}

      {/* Prepaid card */}

      <g transform="translate(54 38) rotate(-9 85 52)">
        <rect
          x="5"
          y="7"
          width="172"
          height="108"
          rx="10"
          fill="#aaa397"
        />

        <rect
          width="172"
          height="108"
          rx="10"
          fill="#292929"
        />

        <text
          x="15"
          y="43"
          fontSize="43"
          letterSpacing="-3"
          fill="#ffffff"
        >
          pure
        </text>

        {/* Card chip */}

        <rect
          x="17"
          y="58"
          width="26"
          height="19"
          rx="4"
          fill="#c7b48d"
        />

        <path
          d="
            M17 64h26
            M17 71h26
            M26 58v19
            M35 58v19
          "
          stroke="#96825d"
          strokeWidth=".8"
        />

        <circle
          cx="138"
          cy="85"
          r="12"
          fill="#e95a3d"
        />

        <circle
          cx="151"
          cy="85"
          r="12"
          fill="#e9ae43"
          opacity=".9"
        />
      </g>

      <text
        x="140"
        y="170"
        fontSize="10"
        fontWeight="bold"
        letterSpacing="1.3"
        textAnchor="middle"
        fill="#333333"
      >
        ONE CARD. MANY POSSIBILITIES.
      </text>
    </svg>
  );
}

/* ========================================
   04 / Cookiez
======================================== */

function CookiezArt() {
  const cookies = [
    { x: 75, y: 113, r: 43, color: "#c58a50" },
    { x: 202, y: 105, r: 40, color: "#a54c3e" },
    { x: 144, y: 140, r: 47, color: "#dca365" },
  ];

  const chips = [
    [-0.45, -0.35],
    [0.3, -0.5],
    [0.08, 0.05],
    [-0.45, 0.35],
    [0.5, 0.3],
    [0.02, 0.65],
  ];

  return (
    <svg
      viewBox="0 0 280 196"
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="280" height="196" fill="#f8c9df" />

      {/* Bakery packaging-inspired stripes */}

      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 40 - 90} 196l90 -196h15l-90 196Z`}
          fill="#fce3ee"
          opacity=".65"
        />
      ))}

      {/* Brand typography */}

      <text
        x="140"
        y="51"
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontStyle="italic"
        fontSize="46"
        textAnchor="middle"
        letterSpacing="-3"
        fill="#d52278"
      >
        Cookiez
      </text>

      {/* Illustrated cookies */}

      {cookies.map((cookie, i) => (
        <g key={i}>
          <circle
            cx={cookie.x + 3}
            cy={cookie.y + 5}
            r={cookie.r}
            fill="#a14c6b"
            opacity=".22"
          />

          <circle
            cx={cookie.x}
            cy={cookie.y}
            r={cookie.r}
            fill={cookie.color}
            stroke="#995d3c"
            strokeWidth="1.5"
          />

          <circle
            cx={cookie.x}
            cy={cookie.y}
            r={cookie.r - 5}
            fill="none"
            stroke="#f2c393"
            strokeDasharray="3 6"
            opacity=".8"
          />

          {chips.map(([dx, dy], j) => {
            const x = cookie.x + dx * cookie.r;
            const y = cookie.y + dy * cookie.r;

            return (
              <rect
                key={j}
                x={x - 4}
                y={y - 4}
                width="9"
                height="9"
                rx="2"
                fill={
                  i === 1
                    ? j % 2 === 0
                      ? "#fff0bd"
                      : "#f6d4c3"
                    : "#633523"
                }
                transform={`rotate(${j * 31} ${x} ${y})`}
              />
            );
          })}
        </g>
      ))}

      {/* Decorative sparkles */}

      <path
        d="M20 65v20M10 75h20M258 150v22M247 161h22"
        stroke="#d52278"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
