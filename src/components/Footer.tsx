import { Link } from 'react-router-dom';
import { Zap, Instagram, Mail, Phone, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '../constants/brand';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [error, setError] = useState('');

    const handleNewsletter = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email.trim()) {
            setError('Email is required');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 4000);
    };

    return (
        <footer className="relative bg-slate-950 border-t border-white/5">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-extrabold">
                                <span className="text-gradient">{BRAND.namePrimary}</span>
                                <span className="text-white">{BRAND.nameSecondary}</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            {BRAND.description}
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href={BRAND.social.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                                aria-label="Follow us on Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href={`mailto:${BRAND.contact.email}`}
                                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                                aria-label="Email us"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                            <a
                                href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
                                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                                aria-label="Call us"
                            >
                                <Phone className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h4>
                        <ul className="space-y-3">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/products', label: 'Products' },
                                { to: '/shop', label: 'Shop' },
                                { to: '/stores', label: 'Store Locator' },
                                { to: '/contact', label: 'Contact' },
                            ].map(link => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href={`mailto:${BRAND.contact.email}`} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">
                                    {BRAND.contact.email}
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">
                                    {BRAND.contact.phone}
                                </a>
                            </li>
                            <li className="text-slate-400 text-sm">
                                {BRAND.contact.address.split(',')[0]}<br />{BRAND.contact.address.split(',').slice(1).join(',')}
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Stay Charged</h4>
                        <p className="text-slate-400 text-sm mb-4">Subscribe for exclusive drops, offers, and energy tips.</p>
                        <form onSubmit={handleNewsletter} className="space-y-2" id="newsletter-form">
                            <div className="relative">
                                <input
                                    id="newsletter-email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className={`w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border text-sm text-white placeholder-slate-500 outline-none transition-all ${error ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-emerald-500/50'
                                        }`}
                                />
                                <button
                                    type="submit"
                                    id="newsletter-submit"
                                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center transition-colors"
                                >
                                    <ArrowRight className="w-4 h-4 text-white" />
                                </button>
                            </div>
                            {error && <p className="text-red-400 text-xs">{error}</p>}
                            {subscribed && (
                                <p className="text-emerald-400 text-xs animate-fade-in">⚡ You're in! Welcome to the {BRAND.name} crew.</p>
                            )}
                        </form>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-xs">{BRAND.copyright}</p>
                    <p className="text-slate-600 text-xs">{BRAND.disclaimer}</p>
                </div>
            </div>
        </footer>
    );
}
