import { useParams, Link } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Check } from 'lucide-react';

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313] flex items-center justify-center">
        <Header />
        <div className="text-center">
          <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl mb-4">
            Product Not Found
          </h1>
          <Link to="/products" className="text-white/70 hover:text-white">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 font-['Sarala:Regular',sans-serif]"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>

          {/* Product Detail */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <div className="mb-4">
                <span className="font-['Sarala:Bold',sans-serif] text-white/50 text-sm uppercase">
                  {product.category}
                </span>
              </div>

              <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl lg:text-5xl mb-6">
                {product.name}
              </h1>

              <p className="font-['Sarala:Regular',sans-serif] text-white/80 text-lg mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-4">
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-['Sarala:Regular',sans-serif] text-white/70"
                    >
                      <Check className="text-white flex-shrink-0 mt-0.5" size={20} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price and Add to Cart */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl">
                    ${product.price.toLocaleString()}
                  </span>
                  {!product.inStock && (
                    <span className="font-['Sarala:Bold',sans-serif] text-red-400 text-sm">
                      Out of Stock
                    </span>
                  )}
                </div>

                <button
                  onClick={() => addToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full font-['Sarala:Bold',sans-serif] text-lg transition-colors ${
                    product.inStock
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart size={24} />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>

                {product.inStock && (
                  <p className="font-['Sarala:Regular',sans-serif] text-white/50 text-sm text-center mt-4">
                    Free shipping on orders over $500
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
