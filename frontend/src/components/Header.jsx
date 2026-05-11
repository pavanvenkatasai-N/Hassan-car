import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="site-header"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-white/80 backdrop-blur-xl border-b border-gray-200/60"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between h-20">
                <a
                    href="#top"
                    data-testid="logo-link"
                    className="flex items-center gap-3 group"
                >
                    <div className="w-9 h-9 bg-[#0047FF] flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
                        <span className="font-heading text-white text-lg font-semibold">H</span>
                    </div>
                    <div className="leading-none">
                        <div className="font-heading text-[15px] font-semibold tracking-tight text-[#0A0A0A]">
                            Hasanamba
                        </div>
                        <div className="font-body text-[10px] uppercase tracking-[0.22em] text-[#4B5563] mt-0.5">
                            Car Decor
                        </div>
                    </div>
                </a>

                <nav className="hidden lg:flex items-center gap-10">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`nav-link-${l.label.toLowerCase()}`}
                            className="font-body text-sm text-[#0A0A0A] hover:text-[#0047FF] transition-colors duration-300 relative group"
                        >
                            {l.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#0047FF] group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                </nav>

                <a
                    href="tel:+919741908073"
                    data-testid="header-call-button"
                    className="hidden lg:inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-[#0047FF] text-white px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5"
                >
                    <Phone size={14} strokeWidth={2} />
                    +91 97419 08073
                </a>

                <button
                    onClick={() => setOpen(!open)}
                    data-testid="mobile-menu-toggle"
                    className="lg:hidden p-2 text-[#0A0A0A]"
                    aria-label="Toggle menu"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div
                    data-testid="mobile-menu"
                    className="lg:hidden bg-white border-t border-gray-200/60"
                >
                    <div className="px-5 py-6 flex flex-col gap-5">
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                data-testid={`mobile-nav-link-${l.label.toLowerCase()}`}
                                className="font-body text-base text-[#0A0A0A] hover:text-[#0047FF]"
                            >
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="tel:+919741908073"
                            data-testid="mobile-call-button"
                            className="inline-flex items-center justify-center gap-2 bg-[#0047FF] text-white px-6 py-4 text-sm font-medium tracking-wide"
                        >
                            <Phone size={14} /> +91 97419 08073
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
