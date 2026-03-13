import { useState } from 'react';
import { Link } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Filter } from 'lucide-react';

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const { addToCart } = useCart();

  const filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-5xl lg:text-7xl mb-4">
              OUR PRODUCTS
            </h1>
            <p className="font-['Sarala:Regular',sans-serif] text-white/70 text-lg">
              Discover cutting-edge biohacking technology
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12 flex items-center gap-4 overflow-x-auto pb-4">
            <Filter className="text-white/60 flex-shrink-0" size={20} />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-['Sarala:Bold',sans-serif] text-sm whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all group"
              >
                <Link to={`/products/${product.id}`} className="block">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-['Sarala:Bold',sans-serif] text-white/50 text-xs uppercase">
                      {product.category}
                    </span>
                    {!product.inStock && (
                      <span className="font-['Sarala:Bold',sans-serif] text-red-400 text-xs">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  <Link to={`/products/${product.id}`}>
                    <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-3 hover:text-white/80 transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="font-['Sarala:Regular',sans-serif] text-white/70 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-['Race_Sport:Regular',sans-serif] text-white text-2xl">
                      ${product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full font-['Sarala:Bold',sans-serif] text-sm transition-colors ${
                        product.inStock
                          ? 'bg-white text-black hover:bg-white/90'
                          : 'bg-white/10 text-white/40 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
