const LOGO_URL =
    "https://customer-assets.emergentagent.com/job_hasanamba-premium/artifacts/d6sploxk_WhatsApp%20Image%202026-05-11%20at%204.23.57%20PM.jpeg";

export const Logo = ({ variant = "dark", size = "md" }) => {
    const sizes = {
        sm: "h-14 sm:h-16",
        md: "h-20 sm:h-24",
        lg: "h-28 sm:h-32",
    };
    const cls = sizes[size] || sizes.md;

    // On dark surfaces, wrap the logo in a white plaque so the artwork reads clean
    if (variant === "light") {
        return (
            <div className="inline-flex bg-white px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
                <img
                    src={LOGO_URL}
                    alt="Hasanamba Car Decor"
                    className={`${cls} w-auto object-contain block`}
                    data-testid="brand-logo-image-light"
                />
            </div>
        );
    }

    return (
        <img
            src={LOGO_URL}
            alt="Hasanamba Car Decor"
            className={`${cls} w-auto object-contain block`}
            data-testid="brand-logo-image"
        />
    );
};
