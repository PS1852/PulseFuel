import { useState } from 'react';
import { storeLocations } from '../data/products';
import { MapPin, Clock, Phone, Navigation, Search } from 'lucide-react';

export default function StoreLocator() {
    const [search, setSearch] = useState('');
    const [selectedStore, setSelectedStore] = useState<number | null>(null);

    const filtered = storeLocations.filter(store =>
        store.name.toLowerCase().includes(search.toLowerCase()) ||
        store.address.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-5xl sm:text-6xl font-black text-white mb-4">
                        Find a <span className="text-gradient">Store</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Grab PulseFuel near you. Visit our flagship stores or find us at your local retailer.
                    </p>
                </div>

                {/* Search */}
                <div className="max-w-md mx-auto mb-12">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            id="store-search"
                            type="text"
                            placeholder="Search by city or store name..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm outline-none focus:border-emerald-500/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Map placeholder */}
                    <div className="glass rounded-3xl overflow-hidden h-[400px] lg:h-auto relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                            {/* Stylized map */}
                            <div className="relative w-full h-full p-8">
                                {/* Grid lines */}
                                <div
                                    className="absolute inset-0 opacity-10"
                                    style={{
                                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                                        backgroundSize: '40px 40px',
                                    }}
                                />
                                {/* Map pins */}
                                {filtered.map((store, i) => {
                                    const positions = [
                                        { left: '35%', top: '45%' },
                                        { left: '70%', top: '25%' },
                                        { left: '20%', top: '35%' },
                                        { left: '75%', top: '65%' },
                                        { left: '50%', top: '30%' },
                                        { left: '40%', top: '60%' },
                                    ];
                                    const pos = positions[i % positions.length];
                                    return (
                                        <button
                                            key={store.id}
                                            onClick={() => setSelectedStore(store.id)}
                                            className={`absolute transition-all duration-300 ${selectedStore === store.id ? 'scale-150 z-10' : 'hover:scale-125'
                                                }`}
                                            style={{ left: pos.left, top: pos.top }}
                                        >
                                            <MapPin
                                                className={`w-6 h-6 ${selectedStore === store.id ? 'text-emerald-400' : 'text-emerald-500/60'
                                                    }`}
                                                fill={selectedStore === store.id ? 'rgba(16,185,129,0.3)' : 'transparent'}
                                            />
                                            {selectedStore === store.id && (
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap animate-fade-in">
                                                    {store.name}
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                                {/* US outline (simplified) */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-slate-700 text-xs uppercase tracking-widest">Map View</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Store list */}
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                        {filtered.length === 0 ? (
                            <div className="text-center py-12 text-slate-500">
                                <MapPin className="w-10 h-10 mx-auto mb-3 opacity-50" />
                                <p>No stores found. Try a different search.</p>
                            </div>
                        ) : (
                            filtered.map(store => (
                                <button
                                    key={store.id}
                                    onClick={() => setSelectedStore(store.id)}
                                    className={`w-full text-left glass rounded-2xl p-5 transition-all duration-300 hover:border-white/20 ${selectedStore === store.id ? 'border-emerald-500/40 bg-emerald-500/5' : ''
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${selectedStore === store.id
                                                    ? 'bg-emerald-500/20 text-emerald-400'
                                                    : 'bg-white/5 text-slate-400'
                                                }`}
                                        >
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-white font-bold text-sm mb-1">{store.name}</h3>
                                            <p className="text-slate-400 text-xs mb-3">{store.address}</p>
                                            <div className="flex items-center gap-4 text-xs text-slate-500">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {store.hours}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Phone className="w-3 h-3" /> {store.phone}
                                                </span>
                                            </div>
                                        </div>
                                        <Navigation className={`w-4 h-4 flex-shrink-0 mt-1 ${selectedStore === store.id ? 'text-emerald-400' : 'text-slate-600'}`} />
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
