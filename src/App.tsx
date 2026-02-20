import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './routes/Home';
import Products from './routes/Products';
import Shop from './routes/Shop';
import StoreLocator from './routes/StoreLocator';
import Contact from './routes/Contact';
import NotFound from './routes/NotFound';
import { useCart } from './hooks/useCart';
import { ShoppingCart, X, Minus, Plus, Trash2 } from 'lucide-react';
import SubscriptionToggle from './components/SubscriptionToggle';
import type { Product } from './data/products';

function App() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (product: Product, quantity = 1, isSubscription = false) => {
    cart.addToCart(product, quantity, isSubscription);
  };

  return (
    <BrowserRouter basename="/PulseFuel">
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cart.totalItems} onCartClick={() => setCartOpen(true)} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
            <Route
              path="/shop"
              element={
                <Shop
                  cartItems={cart.items}
                  onAddToCart={handleAddToCart}
                  onRemoveFromCart={cart.removeFromCart}
                  onUpdateQuantity={cart.updateQuantity}
                  onToggleSubscription={cart.toggleSubscription}
                  totalPrice={cart.totalPrice}
                />
              }
            />
            <Route path="/stores" element={<StoreLocator />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />

        {/* Cart Slide-Over */}
        {cartOpen && (
          <div className="fixed inset-0 z-[60]">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
              onClick={() => setCartOpen(false)}
            />
            <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-slate-900 border-l border-white/10 shadow-2xl flex flex-col animate-slide-in-right">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-white font-bold text-lg flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-emerald-400" />
                  Your Cart ({cart.totalItems})
                </h2>
                <button
                  id="close-cart"
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/10 transition text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.items.length === 0 ? (
                  <div className="text-center py-16 text-slate-500">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">Cart is empty</p>
                    <p className="text-xs mt-1">Add some fuel to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {cart.items.map(item => (
                      <div key={item.product.id} className="glass rounded-2xl p-4">
                        <div className="flex items-center gap-4 mb-3">
                          <div
                            className="w-10 h-16 rounded-xl flex-shrink-0"
                            style={{
                              background: `linear-gradient(160deg, ${item.product.color}cc, ${item.product.color}66)`,
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-bold text-sm truncate">{item.product.name}</h4>
                            <p className="text-slate-500 text-xs">{item.product.flavor}</p>
                          </div>
                          <button
                            onClick={() => cart.removeFromCart(item.product.id)}
                            className="p-2 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => cart.updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white font-bold w-6 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => cart.updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-bold text-sm">
                              ${((item.isSubscription ? item.product.price * 0.85 : item.product.price) * item.quantity).toFixed(2)}
                            </p>
                            {item.isSubscription && <p className="text-emerald-400 text-[10px] font-bold">-15% Sub</p>}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-white/5">
                          <SubscriptionToggle
                            isSubscription={item.isSubscription}
                            onToggle={() => cart.toggleSubscription(item.product.id)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cart.items.length > 0 && (
                <div className="p-6 border-t border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-400">Total</span>
                    <span className="text-white font-black text-2xl">${cart.totalPrice.toFixed(2)}</span>
                  </div>
                  <button
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300"
                    onClick={() => setCartOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
