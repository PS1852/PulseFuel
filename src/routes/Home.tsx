import Hero from '../components/Hero';
import FlavorSelector from '../components/FlavorSelector';
import { Link } from 'react-router-dom';
import { Zap, Shield, Battery, Sparkles, ArrowRight } from 'lucide-react';
import type { Product } from '../data/products';

interface HomeProps {
    onAddToCart: (product: Product) => void;
}

export default function Home({ onAddToCart }: HomeProps) {
    return (
        <main>
            <Hero />

            {/* Features Strip */}
            <section className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Zap, title: 'Explosive Energy', desc: 'Up to 300mg caffeine per can for unstoppable performance.' },
                            { icon: Shield, title: 'Zero Sugar', desc: 'All the fuel, none of the crash. Clean energy redefined.' },
                            { icon: Battery, title: 'B-Vitamin Complex', desc: 'Packed with B6, B12, and Niacin for sustained power.' },
                            { icon: Sparkles, title: 'Science-Backed', desc: 'Engineered formula with taurine and natural flavors.' },
                        ].map((item, i) => (
                            <div
                                key={item.title}
                                className="glass rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 group animate-slide-up"
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flavor Selector */}
            <FlavorSelector onAddToCart={onAddToCart} />

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-cyan-900/10" />
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
                        Ready to Get <span className="text-gradient">Charged</span>?
                    </h2>
                    <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                        Subscribe & save 15% on every order. Free shipping on all subscription plans. Cancel anytime.
                    </p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                    >
                        Start Your Subscription
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
