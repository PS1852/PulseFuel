import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Zap } from 'lucide-react';
import { BRAND } from '../constants/brand';

interface NavbarProps {
    cartCount: number;
    onCartClick: () => void;
}

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/shop', label: 'Shop' },
    { to: '/stores', label: 'Stores' },
    { to: '/contact', label: 'Contact' },
];

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();

    /** Collapse navbar on scroll */
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /** Close mobile menu whenever the active route changes */
    useEffect(() => {
        setMobileOpen(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg shadow-emerald-500/5'
                : 'bg-transparent'
                }`}
            role="navigation"
            aria-label="Main navigation"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group" aria-label={`${BRAND.name} home`}>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-shadow">
                            <Zap className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight select-none">
                            <span className="text-gradient">{BRAND.namePrimary}</span>
                            <span className="text-white">{BRAND.nameSecondary}</span>
                        </span>
                    </Link>

                    {/* Desktop navigation links */}
                    <div className="hidden md:flex items-center gap-1" role="list">
                        {NAV_LINKS.map(link => (
                            <Link
                                key={link.to}
                                to={link.to}
                                role="listitem"
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${pathname === link.to
                                    ? 'text-emerald-400 bg-emerald-500/10'
                                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                                    }`}
                                aria-current={pathname === link.to ? 'page' : undefined}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Cart button + mobile toggle */}
                    <div className="flex items-center gap-3">
                        <button
                            id="cart-button"
                            onClick={onCartClick}
                            aria-label={`Open cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
                            className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200 hover:border-emerald-500/30"
                        >
                            <ShoppingCart className="w-5 h-5 text-slate-300" aria-hidden="true" />
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse-glow"
                                    aria-hidden="true"
                                >
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile hamburger toggle */}
                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition text-slate-300"
                            onClick={() => setMobileOpen(prev => !prev)}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-menu"
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        >
                            {mobileOpen ? (
                                <X className="w-6 h-6" aria-hidden="true" />
                            ) : (
                                <Menu className="w-6 h-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile slide-down menu */}
            <div
                id="mobile-menu"
                className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                aria-hidden={!mobileOpen}
            >
                <div className="px-4 pb-4 pt-2 bg-slate-900/95 backdrop-blur-xl border-t border-white/5">
                    {NAV_LINKS.map(link => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${pathname === link.to
                                ? 'text-emerald-400 bg-emerald-500/10'
                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                                }`}
                            aria-current={pathname === link.to ? 'page' : undefined}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
