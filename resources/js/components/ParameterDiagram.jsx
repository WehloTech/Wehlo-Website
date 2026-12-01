/**
 * Hardware-agnostic meteorological and hydrological data schematics for the 9 monitored AWS parameters.
 * Uses only WEHLO's slate neutral + core blue (#1d4ed8) / river teal (#479295) palette.
 */
export default function ParameterDiagram({
    id,
    accent = "#1d4ed8",
    prefix = "desktop",
}) {
    const borderSubtle = "#e2e8f0";
    const tickMuted = "#cbd5e1";
    const strokeMuted = "#94a3b8";
    const axisText = "#64748b";
    const labelDark = "#334155";

    const uid = (name) => `${prefix}-${id || "param"}-${name}`;

    const rainBars = [28, 42, 62, 88, 118, 142, 126, 98, 72, 50, 36, 24];

    const humidityTicks = Array.from({ length: 25 }, (_, i) => {
        const deg = 150 + i * 10;
        const rad = (deg * Math.PI) / 180;
        const major = i % 6 === 0;
        const innerR = major ? 58 : 61;
        const outerR = 65;
        return {
            i,
            major,
            x1: 230 + Math.cos(rad) * innerR,
            y1: 136 + Math.sin(rad) * innerR,
            x2: 230 + Math.cos(rad) * outerR,
            y2: 136 + Math.sin(rad) * outerR,
        };
    });

    const windTicks = Array.from({ length: 72 }, (_, i) => {
        const deg = i * 5 - 90;
        const rad = (deg * Math.PI) / 180;
        const cardinal = i % 18 === 0;
        const intercardinal = !cardinal && i % 9 === 0;
        const innerR = cardinal ? 67 : intercardinal ? 71 : 74;
        const outerR = 78;
        return {
            i,
            cardinal,
            intercardinal,
            x1: 230 + Math.cos(rad) * innerR,
            y1: 125 + Math.sin(rad) * innerR,
            x2: 230 + Math.cos(rad) * outerR,
            y2: 125 + Math.sin(rad) * outerR,
        };
    });

    return (
        <svg
            viewBox="0 0 460 250"
            fill="none"
            className="block h-full max-h-[268px] w-full font-sans"
            aria-hidden="true"
        >
            {id === "rainfall" && (
                <>
                    <defs>
                        <linearGradient id={uid("barGrad")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.92" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.34" />
                        </linearGradient>
                    </defs>

                    {[58, 98, 138, 178, 200].map((y) => (
                        <line
                            key={y}
                            x1="56"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke={y === 200 ? tickMuted : borderSubtle}
                            strokeWidth={y === 200 ? "1.25" : "1"}
                        />
                    ))}

                    {rainBars.map((h, idx) => {
                        const x = 70 + idx * 28;
                        const y = 200 - h;
                        const isTall = h >= 90;
                        const isMid = h >= 60 && h < 90;
                        return (
                            <rect
                                key={idx}
                                x={x}
                                y={y}
                                width="16"
                                height={h}
                                rx="4"
                                fill={
                                    isTall
                                        ? `url(#${uid("barGrad")})`
                                        : isMid
                                          ? accent
                                          : borderSubtle
                                }
                                opacity={isMid ? 0.34 : 1}
                            />
                        );
                    })}

                    <text
                        x="404"
                        y="220"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        mm/hr
                    </text>
                </>
            )}

            {id === "air-temperature" && (
                <>
                    <defs>
                        <linearGradient id={uid("tempArea")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    <text
                        x="404"
                        y="42"
                        textAnchor="end"
                        fill={accent}
                        fontSize="11.5"
                        fontWeight="600"
                    >
                        °C
                    </text>

                    {[56, 96, 136, 176, 200].map((y) => (
                        <line
                            key={y}
                            x1="56"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke={y === 200 ? tickMuted : borderSubtle}
                            strokeWidth={y === 200 ? "1.25" : "1"}
                        />
                    ))}

                    <path
                        d="M58 152 C92 162, 114 172, 142 172 C196 172, 238 64, 292 64 C336 64, 368 118, 402 134 L402 200 L58 200 Z"
                        fill={`url(#${uid("tempArea")})`}
                    />
                    <path
                        d="M58 152 C92 162, 114 172, 142 172 C196 172, 238 64, 292 64 C336 64, 368 118, 402 134"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />

                    <circle
                        cx="142"
                        cy="172"
                        r="5"
                        fill="#ffffff"
                        stroke={strokeMuted}
                        strokeWidth="2"
                    />
                    <circle
                        cx="292"
                        cy="64"
                        r="5"
                        fill="#ffffff"
                        stroke={accent}
                        strokeWidth="2.25"
                    />
                </>
            )}

            {id === "air-humidity" && (
                <>
                    <path
                        d="M162.45 175 A78 78 0 1 1 297.55 175"
                        stroke={borderSubtle}
                        strokeWidth="10"
                        strokeLinecap="round"
                    />
                    <path
                        d="M162.45 175 A78 78 0 0 1 292.1 88.8"
                        stroke={accent}
                        strokeWidth="10"
                        strokeLinecap="round"
                    />
                    <circle
                        cx="230"
                        cy="136"
                        r="53"
                        stroke={borderSubtle}
                        strokeWidth="1"
                        strokeDasharray="2 4"
                    />

                    {humidityTicks.map((t) => (
                        <line
                            key={t.i}
                            x1={t.x1}
                            y1={t.y1}
                            x2={t.x2}
                            y2={t.y2}
                            stroke={t.major ? strokeMuted : tickMuted}
                            strokeWidth={t.major ? "1.5" : "1"}
                        />
                    ))}

                    <text
                        x="144"
                        y="192"
                        textAnchor="middle"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        0%
                    </text>
                    <text
                        x="230"
                        y="38"
                        textAnchor="middle"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        50%
                    </text>
                    <text
                        x="316"
                        y="192"
                        textAnchor="middle"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        100%
                    </text>
                    <text
                        x="230"
                        y="144"
                        textAnchor="middle"
                        fill={labelDark}
                        fontSize="14"
                        fontWeight="600"
                    >
                        % RH
                    </text>
                </>
            )}

            {id === "barometric-pressure" && (
                <>
                    <defs>
                        <linearGradient id={uid("pressArea")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    {[54, 90, 126, 162, 198].map((y) => (
                        <line
                            key={y}
                            x1="56"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke={y === 198 ? tickMuted : borderSubtle}
                            strokeWidth={y === 198 ? "1.25" : "1"}
                        />
                    ))}
                    {[56, 125.6, 195.2, 264.8, 334.4, 404].map((x) => (
                        <line
                            key={x}
                            x1={x}
                            y1="54"
                            x2={x}
                            y2="198"
                            stroke={borderSubtle}
                            strokeWidth="1"
                        />
                    ))}

                    <path
                        d="M60 74 C128 76, 176 96, 228 126 C280 156, 336 174, 398 178 L398 198 L60 198 Z"
                        fill={`url(#${uid("pressArea")})`}
                    />
                    <path
                        d="M60 74 C128 76, 176 96, 228 126 C280 156, 336 174, 398 178"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />

                    <line
                        x1="228"
                        y1="126"
                        x2="228"
                        y2="198"
                        stroke={accent}
                        strokeWidth="1"
                        strokeDasharray="3 3"
                        opacity="0.55"
                    />
                    <circle
                        cx="228"
                        cy="126"
                        r="5"
                        fill="#ffffff"
                        stroke={accent}
                        strokeWidth="2.25"
                    />

                    <text
                        x="404"
                        y="218"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        hPa
                    </text>
                </>
            )}

            {id === "wind-speed" && (
                <>
                    <defs>
                        <linearGradient id={uid("windArea")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    {[56, 98, 140, 182, 202].map((y) => (
                        <line
                            key={y}
                            x1="56"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke={y === 202 ? tickMuted : borderSubtle}
                            strokeWidth={y === 202 ? "1.25" : "1"}
                        />
                    ))}

                    <path
                        d="M60 176 C98 170, 126 154, 158 128 C186 105, 206 138, 228 124 C252 108, 268 58, 286 58 C306 58, 326 112, 354 118 C374 122, 388 134, 402 142 L402 202 L60 202 Z"
                        fill={`url(#${uid("windArea")})`}
                    />
                    <path
                        d="M60 176 C98 170, 126 154, 158 128 C186 105, 206 138, 228 124 C252 108, 268 58, 286 58 C306 58, 326 112, 354 118 C374 122, 388 134, 402 142"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />

                    <circle
                        cx="286"
                        cy="58"
                        r="5"
                        fill="#ffffff"
                        stroke={accent}
                        strokeWidth="2.25"
                    />

                    <text
                        x="404"
                        y="220"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        m/s
                    </text>
                </>
            )}

            {id === "wind-direction" && (
                <>
                    <circle cx="230" cy="125" r="78" stroke={tickMuted} strokeWidth="1.25" />
                    <circle
                        cx="230"
                        cy="125"
                        r="52"
                        stroke={borderSubtle}
                        strokeWidth="1"
                        strokeDasharray="3 3"
                    />
                    <circle cx="230" cy="125" r="26" stroke={borderSubtle} strokeWidth="1" />

                    {windTicks.map((t) => (
                        <line
                            key={t.i}
                            x1={t.x1}
                            y1={t.y1}
                            x2={t.x2}
                            y2={t.y2}
                            stroke={t.cardinal ? axisText : t.intercardinal ? strokeMuted : tickMuted}
                            strokeWidth={t.cardinal ? "1.5" : "1"}
                        />
                    ))}

                    <line
                        x1="202"
                        y1="153"
                        x2="230"
                        y2="125"
                        stroke={accent}
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        opacity="0.55"
                    />
                    <line
                        x1="230"
                        y1="125"
                        x2="280"
                        y2="75"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M268 74 L281 74 L281 87"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle
                        cx="230"
                        cy="125"
                        r="5"
                        fill="#ffffff"
                        stroke={accent}
                        strokeWidth="2.25"
                    />

                    <text
                        x="230"
                        y="34"
                        textAnchor="middle"
                        fill={labelDark}
                        fontSize="11.5"
                        fontWeight="600"
                    >
                        N
                    </text>
                    <text
                        x="322"
                        y="129"
                        textAnchor="middle"
                        fill={labelDark}
                        fontSize="11"
                        fontWeight="500"
                    >
                        E
                    </text>
                    <text
                        x="230"
                        y="224"
                        textAnchor="middle"
                        fill={labelDark}
                        fontSize="11"
                        fontWeight="500"
                    >
                        S
                    </text>
                    <text
                        x="138"
                        y="129"
                        textAnchor="middle"
                        fill={labelDark}
                        fontSize="11"
                        fontWeight="500"
                    >
                        W
                    </text>

                    <text
                        x="408"
                        y="224"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        0°–360°
                    </text>
                </>
            )}

            {id === "soil-moisture" && (
                <>
                    <defs>
                        <pattern
                            id={uid("soilDots")}
                            width="16"
                            height="16"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle cx="4" cy="4" r="1" fill={strokeMuted} opacity="0.35" />
                            <circle cx="12" cy="11" r="1" fill={strokeMuted} opacity="0.25" />
                        </pattern>
                        <clipPath id={uid("soilClip")}>
                            <rect x="56" y="66" width="348" height="130" rx="10" />
                        </clipPath>
                    </defs>

                    <g clipPath={`url(#${uid("soilClip")})`}>
                        <rect x="56" y="66" width="348" height="40" fill="#f1f5f9" />
                        <rect x="56" y="106" width="348" height="46" fill={accent} opacity="0.14" />
                        <rect x="56" y="152" width="348" height="44" fill={accent} opacity="0.06" />
                        <rect
                            x="56"
                            y="66"
                            width="348"
                            height="130"
                            fill={`url(#${uid("soilDots")})`}
                        />

                        <line
                            x1="56"
                            y1="106"
                            x2="404"
                            y2="106"
                            stroke={accent}
                            strokeWidth="1.25"
                            strokeDasharray="4 4"
                            opacity="0.5"
                        />
                        <line x1="56" y1="152" x2="404" y2="152" stroke={tickMuted} strokeWidth="1" />
                    </g>

                    <rect
                        x="56"
                        y="66"
                        width="348"
                        height="130"
                        rx="10"
                        stroke={borderSubtle}
                        strokeWidth="1.25"
                    />
                    <line
                        x1="44"
                        y1="66"
                        x2="416"
                        y2="66"
                        stroke={strokeMuted}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />

                    <text
                        x="404"
                        y="218"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        % VWC
                    </text>
                </>
            )}

            {id === "river-water-level" && (
                <>
                    <defs>
                        <linearGradient id={uid("waterGrad")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.07" />
                        </linearGradient>
                        <clipPath id={uid("basinClip")}>
                            <rect x="64" y="54" width="308" height="144" rx="10" />
                        </clipPath>
                    </defs>

                    <rect
                        x="64"
                        y="54"
                        width="308"
                        height="144"
                        rx="10"
                        fill="#f8fafc"
                        stroke={borderSubtle}
                        strokeWidth="1.25"
                    />

                    <g clipPath={`url(#${uid("basinClip")})`}>
                        <path
                            d="M64 114 Q116 107 168 114 T272 114 T372 114 L372 198 L64 198 Z"
                            fill={accent}
                            opacity="0.09"
                        />
                        <path
                            d="M64 126 Q116 119 168 126 T272 126 T372 126 L372 198 L64 198 Z"
                            fill={`url(#${uid("waterGrad")})`}
                        />
                        <path
                            d="M64 126 Q116 119 168 126 T272 126 T372 126"
                            stroke={accent}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                        />
                    </g>

                    <line
                        x1="388"
                        y1="66"
                        x2="388"
                        y2="188"
                        stroke={tickMuted}
                        strokeWidth="1.25"
                        strokeLinecap="round"
                    />
                    {[68, 88, 108, 126, 146, 166, 186].map((y) => {
                        const isSurface = y === 126;
                        return (
                            <line
                                key={y}
                                x1={isSurface ? 380 : 383}
                                y1={y}
                                x2="394"
                                y2={y}
                                stroke={isSurface ? accent : tickMuted}
                                strokeWidth={isSurface ? "2" : "1.25"}
                                strokeLinecap="round"
                            />
                        );
                    })}

                    <text
                        x="404"
                        y="218"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        m
                    </text>
                </>
            )}

            {id === "water-flow-velocity" && (
                <>
                    <defs>
                        <linearGradient id={uid("flowWash")} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.03" />
                            <stop offset="50%" stopColor={accent} stopOpacity="0.12" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0.03" />
                        </linearGradient>
                    </defs>

                    <rect
                        x="56"
                        y="58"
                        width="348"
                        height="134"
                        rx="10"
                        fill={`url(#${uid("flowWash")})`}
                        stroke={borderSubtle}
                        strokeWidth="1.25"
                    />

                    {[82, 103, 125, 147, 168].map((y) => (
                        <line
                            key={y}
                            x1="56"
                            y1={y}
                            x2="404"
                            y2={y}
                            stroke={borderSubtle}
                            strokeWidth="1"
                            opacity="0.65"
                        />
                    ))}

                    {[
                        { y: 82, x2: 248, opacity: 0.42, width: 1.75 },
                        { y: 103, x2: 318, opacity: 0.72, width: 2 },
                        { y: 125, x2: 364, opacity: 1, width: 2.5 },
                        { y: 147, x2: 318, opacity: 0.72, width: 2 },
                        { y: 168, x2: 248, opacity: 0.42, width: 1.75 },
                    ].map((row) => (
                        <g key={row.y} opacity={row.opacity}>
                            <line
                                x1="86"
                                y1={row.y}
                                x2={row.x2}
                                y2={row.y}
                                stroke={accent}
                                strokeWidth={row.width}
                                strokeLinecap="round"
                            />
                            <path
                                d={`M${row.x2 - 8} ${row.y - 5} L${row.x2} ${row.y} L${row.x2 - 8} ${row.y + 5}`}
                                stroke={accent}
                                strokeWidth={row.width}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </g>
                    ))}

                    <text
                        x="404"
                        y="214"
                        textAnchor="end"
                        fill={axisText}
                        fontSize="11"
                        fontWeight="500"
                    >
                        m/s
                    </text>
                </>
            )}
        </svg>
    );
}
