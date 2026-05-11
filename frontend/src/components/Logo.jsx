export const Logo = ({ variant = "dark", size = "md" }) => {
    const textColor = variant === "light" ? "#FFFFFF" : "#0A0A0A";
    const subColor = variant === "light" ? "#FFFFFFAA" : "#0A0A0A";
    const accent = "#0047FF";

    const sizes = {
        sm: { wrap: "gap-1.5", svg: 28, title: "text-[11px]", sub: "text-[8px]" },
        md: { wrap: "gap-2", svg: 38, title: "text-[15px]", sub: "text-[9px]" },
        lg: { wrap: "gap-3", svg: 56, title: "text-2xl", sub: "text-xs" },
    };
    const s = sizes[size] || sizes.md;

    return (
        <div className={`flex flex-col items-center ${s.wrap} leading-none`}>
            {/* Car silhouette */}
            <svg
                width={s.svg * 2.6}
                height={s.svg}
                viewBox="0 0 260 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                {/* Roof + body outline */}
                <path
                    d="M18 78
                       C 18 70, 24 64, 34 60
                       L 58 44
                       C 70 36, 84 30, 100 28
                       L 160 28
                       C 178 30, 192 36, 204 46
                       L 224 60
                       C 236 64, 242 70, 242 78"
                    stroke={accent}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Window divider */}
                <path
                    d="M104 30 L 118 58 L 196 58 L 184 36"
                    stroke={accent}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.85"
                />
                {/* Hood crease */}
                <path
                    d="M150 30 L 150 58"
                    stroke={accent}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.7"
                />
                {/* Underline */}
                <path
                    d="M16 82 L 244 82"
                    stroke={accent}
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.55"
                />
            </svg>

            {/* Wordmark */}
            <div
                className={`font-heading ${s.title} font-semibold tracking-[0.18em]`}
                style={{ color: textColor }}
            >
                HONOUR SPORTS
            </div>

            {/* Dashed tagline */}
            <div className="flex items-center gap-2" style={{ color: accent }}>
                <span className="h-px w-3 bg-current opacity-60" />
                <span className="h-px w-1.5 bg-current" />
                <span
                    className={`font-heading ${s.sub} font-semibold uppercase tracking-[0.32em]`}
                    style={{ color: subColor }}
                >
                    Car Decor
                </span>
                <span className="h-px w-1.5 bg-current" />
                <span className="h-px w-3 bg-current opacity-60" />
            </div>
        </div>
    );
};
