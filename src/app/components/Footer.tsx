import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#171717] to-[#131313] border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-['Race_Sport:Regular',sans-serif] text-white text-xl mb-4">
              BIOHACK TECH
            </h3>
            <p className="font-['Sarala:Regular',sans-serif] text-white/60 text-sm">
              Unlock your peak performance with cutting-edge biohacking technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Sarala:Bold',sans-serif] text-white text-sm mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 font-['Sarala:Regular',sans-serif] text-white/60 text-sm">
              <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-['Sarala:Bold',sans-serif] text-white text-sm mb-4">
              SUPPORT
            </h4>
            <ul className="space-y-2 font-['Sarala:Regular',sans-serif] text-white/60 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-['Sarala:Bold',sans-serif] text-white text-sm mb-4">
              FOLLOW US
            </h4>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-white/60 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white hover:text-white/60 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-white/60 transition-colors">
                <Youtube size={20} />
              </a>
              <a href="#" className="text-white hover:text-white/60 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="font-['Sarala:Regular',sans-serif] text-white/40 text-sm text-center">
            © 2026 Biohack Tech. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
