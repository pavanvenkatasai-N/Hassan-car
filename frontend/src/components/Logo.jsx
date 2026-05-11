const LOGO_URL =
    "https://customer-assets.emergentagent.com/job_hasanamba-premium/artifacts/d6sploxk_WhatsApp%20Image%202026-05-11%20at%204.23.57%20PM.jpeg";

export const Logo = ({ variant = "dark", size = "md" }) => {
    const sizes = {
        sm: "h-14 sm:h-16",
        md: "h-20 sm:h-24",
        lg: "h-28 sm:h-32",
    };
    const cls = sizes[size] || sizes.md;

    // Dark variant = used on dark backgrounds (e.g. footer).
    // Image has a white background, so on dark surfaces we render a wordmark instead.
    if (variant === "light") {
        return (
            <div className="flex flex-col items-start leading-none gap-2">
                <div className="font-heading text-2xl sm:text-3xl font-semibold tracking-[0.16em] text-white">
                    HASANAMBA
                </div>
                <div className="flex items-center gap-2 text-[#0047FF]">
                    <span className="h-px w-3 bg-current opacity-60" />
                    <span className="h-px w-1.5 bg-current" />
                    <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0047FF]">
                        Car Decor
                    </span>
                    <span className="h-px w-1.5 bg-current" />
                    <span className="h-px w-3 bg-current opacity-60" />
                </div>
            </div>
        );
    }

    // On the white header, multiply-blend strips the image's white background
    // so only the blue car + black wordmark remain — no visible white box.
    return (
        <img
            src={LOGO_URL}
            alt="Hasanamba Car Decor"
            data-testid="brand-logo-image"
            className={`${cls} w-auto object-contain block`}
            style={{ mixBlendMode: "multiply" }}
        />
    );
};
