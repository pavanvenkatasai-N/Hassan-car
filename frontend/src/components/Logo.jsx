const LOGO_URL =
    "https://customer-assets.emergentagent.com/job_hasanamba-premium/artifacts/d6sploxk_WhatsApp%20Image%202026-05-11%20at%204.23.57%20PM.jpeg";

export const Logo = ({ variant = "dark", size = "md" }) => {
    const sizes = {
        sm: { img: "h-12 sm:h-14", textSize: "text-[15px]", sub: "text-[9px]" },
        md: { img: "h-16 sm:h-20", textSize: "text-base", sub: "text-[10px]" },
        lg: { img: "h-24 sm:h-28", textSize: "text-xl", sub: "text-xs" },
    };
    const s = sizes[size] || sizes.md;

    // On dark backgrounds, fall back to a wordmark (image has white bg)
    if (variant === "light") {
        return (
            <div className="flex flex-col items-start leading-none gap-1.5">
                <div className={`font-heading ${s.textSize} font-semibold tracking-[0.16em] text-white`}>
                    HASANAMBA
                </div>
                <div className="flex items-center gap-2 text-[#0047FF]">
                    <span className="h-px w-3 bg-current opacity-60" />
                    <span className="h-px w-1.5 bg-current" />
                    <span
                        className={`font-heading ${s.sub} font-semibold uppercase tracking-[0.32em] text-[#0047FF]`}
                    >
                        Car Decor
                    </span>
                    <span className="h-px w-1.5 bg-current" />
                    <span className="h-px w-3 bg-current opacity-60" />
                </div>
            </div>
        );
    }

    return (
        <img
            src={LOGO_URL}
            alt="Hasanamba Car Decor"
            className={`${s.img} w-auto object-contain block`}
            data-testid="brand-logo-image"
        />
    );
};
