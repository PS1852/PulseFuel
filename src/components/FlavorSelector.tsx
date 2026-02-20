import { useState } from 'react';
import { products } from '../data/products';
import { Zap, Droplets, Flame, Info, X } from 'lucide-react';
import type { Product } from '../data/products';

interface FlavorSelectorProps {
    onAddToCart?: (product: Product) => void;
}

export default function FlavorSelector({ onAddToCart }: FlavorSelectorProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [showNutrition, setShowNutrition] = useState(false);
    const selected = products[selectedIndex];

    return (
        <section className="py-24 relative overflow-hidden" id="flavor-selector">
            {/* Background glow tied to selected flavor */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px] opacity-20 transition-all duration-700"
                style={{ backgroundColor: selected.color }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
                        Choose Your <span className="text-gradient">Fuel</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Six uniquely engineered flavors. Find the one that matches your energy.
                    </p>
                </div>

                {/* Flavor pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {products.map((product, i) => (
                        <button
                            key={product.id}
                            id={`flavor-btn-${product.id}`}
                            onClick={() => setSelectedIndex(i)}
                            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${selectedIndex === i
                                    ? 'text-white shadow-lg scale-105'
                                    : 'text-slate-400 border-white/10 hover:border-white/20 hover:text-white bg-white/5'
                                }`}
                            style={
                                selectedIndex === i
                                    ? {
                                        backgroundColor: product.color + '20',
                                        borderColor: product.color + '60',
                                        boxShadow: `0 0 20px ${product.color}30`,
                                    }
                                    : undefined
                            }
                        >
                            {product.flavor}
                        </button>
                    ))}
                </div>

                {/* Product display */}
                <div className="grid lg:grid-cols-2 gap-12 items-center flavor-transition">
                    {/* Can visual */}
                    <div className="flex items-center justify-center">
                        <div className="relative animate-float" key={selected.id}>
                            {/* Rotating can */}
                            <div
                                className="w-44 h-72 sm:w-52 sm:h-80 rounded-[2rem] shadow-2xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500"
                                style={{
                                    background: `linear-gradient(135deg, ${selected.color}cc, ${selected.color}88, ${selected.color}44)`,
                                    boxShadow: `0 25px 60px ${selected.color}40`,
                                }}
                            >
                                {/* Shine */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12" />
                                <div className="relative z-10 text-center px-4">
                                    <Zap className="w-10 h-10 text-white/90 mx-auto mb-2" />
                                    <div className="text-white font-black text-lg tracking-tight">PULSE</div>
                                    <div className="text-white/80 font-black text-2xl tracking-tighter -mt-1">FUEL</div>
                                    <div className="mt-3 w-full h-px bg-white/20" />
                                    <div className="mt-3 text-[10px] uppercase tracking-[0.15em] text-white/60 font-bold">{selected.flavor}</div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 h-10 bg-black/20" />
                            </div>

                            {/* Decorative particles */}
                            <div
                                className="absolute -top-6 -right-6 w-4 h-4 rounded-full animate-ping"
                                style={{ backgroundColor: selected.color, opacity: 0.6 }}
                            />
                            <div
                                className="absolute -bottom-4 -left-8 w-3 h-3 rounded-full animate-ping"
                                style={{ backgroundColor: selected.color, opacity: 0.4, animationDelay: '0.7s' }}
                            />
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flavor-transition">
                        <div
                            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                            style={{ backgroundColor: selected.color + '20', color: selected.color }}
                        >
                            {selected.tagline}
                        </div>
                        <h3 className="text-3xl sm:text-4xl font-black text-white mb-2">{selected.name}</h3>
                        <p className="text-slate-400 text-base leading-relaxed mb-8">{selected.description}</p>

                        {/* Quick stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="glass rounded-2xl p-4 text-center">
                                <Zap className="w-5 h-5 mx-auto mb-2" style={{ color: selected.color }} />
                                <div className="text-white font-bold text-lg">{selected.caffeine}mg</div>
                                <div className="text-slate-500 text-xs uppercase tracking-wider">Caffeine</div>
                            </div>
                            <div className="glass rounded-2xl p-4 text-center">
                                <Flame className="w-5 h-5 mx-auto mb-2" style={{ color: selected.color }} />
                                <div className="text-white font-bold text-lg">{selected.calories}</div>
                                <div className="text-slate-500 text-xs uppercase tracking-wider">Calories</div>
                            </div>
                            <div className="glass rounded-2xl p-4 text-center">
                                <Droplets className="w-5 h-5 mx-auto mb-2" style={{ color: selected.color }} />
                                <div className="text-white font-bold text-lg">{selected.sugar}g</div>
                                <div className="text-slate-500 text-xs uppercase tracking-wider">Sugar</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                id={`add-to-cart-${selected.id}`}
                                onClick={() => onAddToCart?.(selected)}
                                className="px-8 py-3.5 rounded-2xl text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                                style={{
                                    background: `linear-gradient(135deg, ${selected.color}, ${selected.color}bb)`,
                                    boxShadow: `0 10px 25px ${selected.color}30`,
                                }}
                            >
                                Add to Cart — ${selected.price.toFixed(2)}
                            </button>
                            <button
                                id="nutrition-info-btn"
                                onClick={() => setShowNutrition(true)}
                                className="p-3.5 rounded-2xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all"
                            >
                                <Info className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Nutrition Modal */}
            {showNutrition && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowNutrition(false)}>
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
                    <div
                        className="relative glass rounded-3xl p-8 max-w-md w-full max-h-[80vh] overflow-y-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            id="close-nutrition-modal"
                            onClick={() => setShowNutrition(false)}
                            className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/10 transition text-slate-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-black text-white mb-1">Nutrition Facts</h3>
                        <p className="text-sm font-semibold mb-6" style={{ color: selected.color }}>{selected.name} — {selected.flavor}</p>

                        <div className="space-y-3">
                            <div className="flex justify-between py-2 border-b border-white/10">
                                <span className="text-slate-400 text-sm">Serving Size</span>
                                <span className="text-white text-sm font-medium">{selected.nutrition.servingSize}</span>
                            </div>
                            {Object.entries(selected.nutrition).filter(([k]) => k !== 'servingSize').map(([key, value]) => (
                                <div key={key} className="flex justify-between py-2 border-b border-white/5">
                                    <span className="text-slate-400 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    <span className="text-white text-sm font-medium">{value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <h4 className="text-white font-semibold text-sm mb-3">Ingredients</h4>
                            <p className="text-slate-400 text-xs leading-relaxed">{selected.ingredients.join(', ')}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
