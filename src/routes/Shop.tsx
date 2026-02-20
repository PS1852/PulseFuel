import { useState } from 'react';
import { products } from '../data/products';
import { Zap, Plus, Minus, Trash2, ShoppingCart, Check } from 'lucide-react';
import SubscriptionToggle from '../components/SubscriptionToggle';
import type { Product } from '../data/products';
import type { CartItem } from '../hooks/useCart';

interface ShopProps {
    cartItems: CartItem[];
    onAddToCart: (product: Product, quantity?: number, isSubscription?: boolean) => void;
    onRemoveFromCart: (productId: string) => void;
    onUpdateQuantity: (productId: string, quantity: number) => void;
    onToggleSubscription: (productId: string) => void;
    totalPrice: number;
}

export default function Shop({
    cartItems,
    onAddToCart,
    onRemoveFromCart,
    onUpdateQuantity,
    onToggleSubscription,
    totalPrice,
}: ShopProps) {
    const [addedId, setAddedId] = useState<string | null>(null);
    const [checkoutDone, setCheckoutDone] = useState(false);

    const handleAdd = (product: Product) => {
        onAddToCart(product);
        setAddedId(product.id);
        setTimeout(() => setAddedId(null), 1200);
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) return;
        setCheckoutDone(true);
        setTimeout(() => setCheckoutDone(false), 4000);
    };

    return (
        <main className="pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-5xl sm:text-6xl font-black text-white mb-4 text-center">
                    <span className="text-gradient">Shop</span> PulseFuel
                </h1>
                <p className="text-slate-400 text-lg text-center max-w-xl mx-auto mb-16">
                    Choose your flavors, set your quantity, and fuel up.
                </p>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Products list */}
                    <div className="lg:col-span-2 space-y-4">
                        {products.map(product => {
                            const inCart = cartItems.find(item => item.product.id === product.id);
                            return (
                                <div
                                    key={product.id}
                                    className="glass rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-5 transition-all duration-300 hover:border-white/20"
                                >
                                    {/* Mini can */}
                                    <div
                                        className="w-16 h-24 rounded-xl flex-shrink-0 flex items-center justify-center relative overflow-hidden"
                                        style={{
                                            background: `linear-gradient(160deg, ${product.color}cc, ${product.color}66)`,
                                            boxShadow: `0 8px 20px ${product.color}20`,
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12" />
                                        <Zap className="w-5 h-5 text-white/90 relative z-10" />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="text-white font-bold">{product.name}</h3>
                                        <p className="text-slate-500 text-xs">{product.flavor} · {product.caffeine}mg caffeine</p>
                                    </div>

                                    {/* Price */}
                                    <div className="text-white font-bold text-lg">${product.price.toFixed(2)}</div>

                                    {/* Add / Qty */}
                                    {inCart ? (
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => onUpdateQuantity(product.id, inCart.quantity - 1)}
                                                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>
                                            <span className="text-white font-bold w-8 text-center">{inCart.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(product.id, inCart.quantity + 1)}
                                                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                onClick={() => onRemoveFromCart(product.id)}
                                                className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            id={`shop-add-${product.id}`}
                                            onClick={() => handleAdd(product)}
                                            className="px-5 py-2.5 rounded-xl text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
                                            style={{
                                                background: addedId === product.id
                                                    ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                                                    : `linear-gradient(135deg, ${product.color}, ${product.color}bb)`,
                                                boxShadow: `0 6px 15px ${product.color}20`,
                                            }}
                                        >
                                            {addedId === product.id ? (
                                                <><Check className="w-3.5 h-3.5" /> Added</>
                                            ) : (
                                                <><ShoppingCart className="w-3.5 h-3.5" /> Add</>
                                            )}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Cart sidebar */}
                    <div className="lg:col-span-1">
                        <div className="glass rounded-2xl p-6 sticky top-28">
                            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                                <ShoppingCart className="w-5 h-5 text-emerald-400" />
                                Your Cart
                            </h2>

                            {cartItems.length === 0 ? (
                                <p className="text-slate-500 text-sm text-center py-8">Your cart is empty. Add some fuel!</p>
                            ) : (
                                <>
                                    <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-1">
                                        {cartItems.map(item => (
                                            <div key={item.product.id} className="flex items-center gap-3">
                                                <div
                                                    className="w-8 h-12 rounded-lg flex-shrink-0"
                                                    style={{
                                                        background: `linear-gradient(160deg, ${item.product.color}cc, ${item.product.color}66)`,
                                                    }}
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-white text-sm font-medium truncate">{item.product.name}</p>
                                                    <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-white text-sm font-semibold">
                                                        ${((item.isSubscription ? item.product.price * 0.85 : item.product.price) * item.quantity).toFixed(2)}
                                                    </p>
                                                    {item.isSubscription && (
                                                        <p className="text-emerald-400 text-[10px] font-semibold">-15%</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Subscription toggles */}
                                    <div className="space-y-3 mb-6 pt-4 border-t border-white/5">
                                        {cartItems.map(item => (
                                            <div key={item.product.id} className="flex items-center justify-between">
                                                <span className="text-slate-400 text-xs truncate mr-2">{item.product.name}</span>
                                                <SubscriptionToggle
                                                    isSubscription={item.isSubscription}
                                                    onToggle={() => onToggleSubscription(item.product.id)}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Total */}
                                    <div className="pt-4 border-t border-white/10">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-slate-400 text-sm">Total</span>
                                            <span className="text-white font-black text-2xl">${totalPrice.toFixed(2)}</span>
                                        </div>
                                        <button
                                            id="checkout-btn"
                                            onClick={handleCheckout}
                                            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                                        >
                                            {checkoutDone ? '✓ Order Confirmed!' : 'Checkout'}
                                        </button>
                                        {checkoutDone && (
                                            <p className="text-emerald-400 text-xs text-center mt-3 animate-fade-in">
                                                ⚡ Your PulseFuel is on its way!
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
