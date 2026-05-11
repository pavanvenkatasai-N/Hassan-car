const LOGO_URL =
    "https://customer-assets.emergentagent.com/job_hasanamba-premium/artifacts/wmsmeicy_65F027B6-99E7-4799-B4EF-D024A7697472.png";

export const Logo = ({ variant = "dark", size = "md" }) => {
    const sizes = {
        sm: "h-14 sm:h-16",
        md: "h-20 sm:h-24",
        lg: "h-28 sm:h-32",
    };
    const cls = sizes[size] || sizes.md;

    // Footer / dark surface — tight white plaque so the logo artwork reads.
    if (variant === "light") {
        return (
            <div className="inline-flex bg-white px-2 py-1 shadow-[0_6px_24px_rgba(0,0,0,0.18)]">
                <img
                    src={LOGO_URL}
                    alt="Hasanamba Car Decor"
                    data-testid="brand-logo-image-light"
                    className={`${cls} w-auto object-contain block`}
                />
            </div>
        );
    }

    return (
        <img
            src={LOGO_URL}
            alt="Hasanamba Car Decor"
            data-testid="brand-logo-image"
            className={`${cls} w-auto object-contain block`}
        />
    );
};
