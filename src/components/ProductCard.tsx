import { ShoppingCart, Zap } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    index?: number;
}

export default function ProductCard({ product, onAddToCart, index = 0 }: ProductCardProps) {
    return (
        <div
            className="group glass rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-2 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            {/* Can visual */}
            <div className="relative h-64 flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: `radial-gradient(circle at center, ${product.color}40, transparent 70%)` }}
                />
                <div className="relative group-hover:scale-110 transition-transform duration-500">
                    <div
                        className="w-28 h-48 rounded-[1.5rem] shadow-xl flex flex-col items-center justify-center relative overflow-hidden"
                        style={{
                            background: `linear-gradient(160deg, ${product.color}dd, ${product.color}88, ${product.color}44)`,
                            boxShadow: `0 15px 40px ${product.color}30`,
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12" />
                        <div className="relative z-10 text-center">
                            <Zap className="w-6 h-6 text-white/90 mx-auto mb-1" />
                            <div className="text-white font-black text-xs tracking-tight">PULSE</div>
                            <div className="text-white/80 font-black text-base tracking-tighter">FUEL</div>
                            <div className="mt-2 text-[8px] uppercase tracking-[0.1em] text-white/50 font-bold">{product.flavor}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="p-6">
                <div
                    className="text-[10px] uppercase tracking-widest font-bold mb-2"
                    style={{ color: product.color }}
                >
                    {product.tagline}
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{product.description}</p>

                {/* Quick stats */}
                <div className="flex items-center gap-4 mb-5 text-xs text-slate-500">
                    <span>{product.caffeine}mg caffeine</span>
                    <span>•</span>
                    <span>{product.calories} cal</span>
                    <span>•</span>
                    <span>{product.sugar}g sugar</span>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-white font-bold text-xl">${product.price.toFixed(2)}</span>
                    <button
                        id={`card-add-${product.id}`}
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                        style={{
                            background: `linear-gradient(135deg, ${product.color}, ${product.color}bb)`,
                            boxShadow: `0 8px 20px ${product.color}25`,
                        }}
                    >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}
