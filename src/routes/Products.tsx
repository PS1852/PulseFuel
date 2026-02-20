import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import type { Product } from '../data/products';

interface ProductsProps {
    onAddToCart: (product: Product) => void;
}

export default function Products({ onAddToCart }: ProductsProps) {
    return (
        <main className="pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl sm:text-6xl font-black text-white mb-4">
                        Our <span className="text-gradient">Flavors</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Each PulseFuel flavor is precision-engineered for maximum impact. Zero sugar. Zero compromise.
                    </p>
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, i) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            index={i}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
