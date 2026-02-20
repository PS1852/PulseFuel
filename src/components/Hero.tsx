import { Link } from 'react-router-dom';
import { Zap, ChevronRight, Sparkles } from 'lucide-react';
import { BRAND } from '../constants/brand';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-pulse-dark" />
                {/* Animated orbs */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-float" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] animate-pulse" />
                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left – Copy */}
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in">
                            <Sparkles className="w-3.5 h-3.5" />
                            New: Midnight Grape — 300mg Caffeine
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 animate-slide-up">
                            <span className="text-white">Fuel Your</span>
                            <br />
                            <span className="text-gradient">Unstoppable</span>
                            <br />
                            <span className="text-white">Energy</span>
                        </h1>

                        <p className="text-slate-400 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.15s' }}>
                            {BRAND.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.3s' }}>
                            <Link
                                to="/shop"
                                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <Zap className="w-4 h-4" />
                                Shop Now
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-slate-300 font-medium text-sm uppercase tracking-wider hover:bg-white/5 hover:border-white/20 transition-all duration-300"
                            >
                                Explore Flavors
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="mt-14 grid grid-cols-3 gap-6 max-w-sm mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                            {[
                                { value: '6', label: 'Flavors' },
                                { value: '0g', label: 'Sugar' },
                                { value: '300mg', label: 'Max Caffeine' },
                            ].map(stat => (
                                <div key={stat.label} className="text-center lg:text-left">
                                    <div className="text-2xl font-black text-gradient">{stat.value}</div>
                                    <div className="text-slate-500 text-xs uppercase tracking-wider mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right – Can Visual */}
                    <div className="relative flex items-center justify-center">
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px]">
                            {/* Glow ring */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 animate-spin-slow" />
                            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-emerald-500/10 to-transparent animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '18s' }} />

                            {/* Floating can representation */}
                            <div className="absolute inset-0 flex items-center justify-center animate-float">
                                <div className="relative">
                                    {/* Can shape */}
                                    <div className="w-32 sm:w-40 lg:w-48 h-56 sm:h-64 lg:h-80 rounded-[2rem] bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 shadow-2xl shadow-emerald-500/30 flex flex-col items-center justify-center relative overflow-hidden bottle-showcase">
                                        {/* Shine effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-150%] animate-[shimmer_3s_ease-in-out_infinite]" />
                                        {/* Label */}
                                        <div className="relative z-10 text-center px-4">
                                            <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-white/90 mx-auto mb-2" />
                                            <div className="text-white font-black text-lg sm:text-xl tracking-tight">{BRAND.namePrimary.toUpperCase()}</div>
                                            <div className="text-emerald-100/80 font-black text-2xl sm:text-3xl tracking-tighter -mt-1">{BRAND.nameSecondary.toUpperCase()}</div>
                                            <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-emerald-100/60 font-semibold">Energy Drink</div>
                                            <div className="mt-1 text-[9px] text-emerald-100/40">473ml / 16 fl oz</div>
                                        </div>
                                        {/* Bottom stripe */}
                                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-emerald-900/40" />
                                    </div>

                                    {/* Floating particles */}
                                    <div className="absolute -top-4 -right-4 w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75" />
                                    <div className="absolute -bottom-2 -left-6 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '1s' }} />
                                    <div className="absolute top-1/3 -right-8 w-2 h-2 bg-emerald-300 rounded-full animate-ping opacity-60" style={{ animationDelay: '0.5s' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-pulse-dark to-transparent" />
        </section>
    );
}
