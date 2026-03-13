import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { CreditCard, Lock } from 'lucide-react';

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would process the payment
    alert('Order placed successfully! (This is a demo - no actual payment processed)');
    clearCart();
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const shippingCost = totalPrice >= 500 ? 0 : 50;
  const total = totalPrice + shippingCost;

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-5xl lg:text-7xl mb-12">
            CHECKOUT
          </h1>

          <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <h2 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-6">
                  Contact Information
                </h2>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                />
              </div>

              {/* Shipping Address */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <h2 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-6">
                  Shipping Address
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Address"
                    required
                    className="md:col-span-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="State"
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    placeholder="ZIP code"
                    required
                    className="md:col-span-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <h2 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-6 flex items-center gap-2">
                  <CreditCard size={24} />
                  Payment Information
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="Card number"
                    required
                    maxLength={19}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      required
                      maxLength={5}
                      className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                    />
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="CVV"
                      required
                      maxLength={4}
                      className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/50 font-['Sarala:Regular',sans-serif] focus:outline-none focus:border-white/30"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-white/50 text-sm font-['Sarala:Regular',sans-serif]">
                  <Lock size={16} />
                  <span>Your payment information is secure</span>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sticky top-32">
                <h2 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-['Sarala:Bold',sans-serif] text-white text-sm">
                          {item.name}
                        </p>
                        <p className="font-['Sarala:Regular',sans-serif] text-white/50 text-xs">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-['Sarala:Bold',sans-serif] text-white text-sm">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex justify-between font-['Sarala:Regular',sans-serif] text-white/70">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-['Sarala:Regular',sans-serif] text-white/70">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <div className="flex justify-between font-['Race_Sport:Regular',sans-serif] text-white text-2xl">
                      <span>Total</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black font-['Sarala:Bold',sans-serif] px-8 py-4 rounded-full hover:bg-white/90 transition-colors mt-6"
                >
                  Place Order
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
