import { Link } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

export function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
        <Header />
        <div className="pt-32 pb-16">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-md mx-auto">
              <ShoppingBag className="text-white/20 w-24 h-24 mx-auto mb-6" />
              <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl mb-4">
                YOUR CART IS EMPTY
              </h1>
              <p className="font-['Sarala:Regular',sans-serif] text-white/70 mb-8">
                Start exploring our biohacking products to optimize your performance.
              </p>
              <Link
                to="/products"
                className="inline-block bg-white text-black font-['Sarala:Bold',sans-serif] px-8 py-4 rounded-full hover:bg-white/90 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-5xl lg:text-7xl mb-12">
            YOUR CART
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <div
                  key={item.id}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex gap-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-['Sarala:Bold',sans-serif] text-white text-lg">
                          {item.name}
                        </h3>
                        <p className="font-['Sarala:Regular',sans-serif] text-white/50 text-sm">
                          {item.category}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-white/50 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-3 bg-white/5 rounded-full p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-white hover:text-white/70 p-2 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-['Sarala:Bold',sans-serif] text-white w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-white hover:text-white/70 p-2 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <span className="font-['Race_Sport:Regular',sans-serif] text-white text-xl">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sticky top-32">
                <h2 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between font-['Sarala:Regular',sans-serif] text-white/70">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-['Sarala:Regular',sans-serif] text-white/70">
                    <span>Shipping</span>
                    <span>{totalPrice >= 500 ? 'FREE' : '$50'}</span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between font-['Race_Sport:Regular',sans-serif] text-white text-2xl">
                      <span>Total</span>
                      <span>${(totalPrice + (totalPrice >= 500 ? 0 : 50)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full bg-white text-black font-['Sarala:Bold',sans-serif] px-8 py-4 rounded-full hover:bg-white/90 transition-colors text-center"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/products"
                  className="block w-full text-center text-white/70 hover:text-white font-['Sarala:Regular',sans-serif] mt-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
