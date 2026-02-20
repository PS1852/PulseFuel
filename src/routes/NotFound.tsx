import { Link } from 'react-router-dom';
import { Zap, Home } from 'lucide-react';

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center">
            <div className="text-center px-4">
                <div className="relative inline-block mb-8">
                    <span className="text-[10rem] font-black text-gradient leading-none opacity-20">404</span>
                    <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 text-emerald-400 animate-pulse-glow" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">Out of Fuel</h1>
                <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto">
                    Looks like this page ran out of energy. Let's get you back on track.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                    <Home className="w-4 h-4" />
                    Back to Home
                </Link>
            </div>
        </main>
    );
}
