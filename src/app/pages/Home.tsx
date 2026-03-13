import { Link } from 'react-router';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import imgMainImage from "figma:asset/5198ba35cffabaf9e553a3f8a02ae3c5208d3dea.png";
import imgEllipse5 from "figma:asset/ea8bbec4607cb8a7601aed296bcfbc7a2d50cb2f.png";

export function Home() {
  const features = [
    {
      icon: Zap,
      title: "Peak Performance",
      description: "Optimize your body and mind with science-backed technology"
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Premium biohacking devices with verified safety standards"
    },
    {
      icon: Sparkles,
      title: "Cutting Edge",
      description: "Latest innovations in human enhancement and wellness"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-6xl lg:text-8xl leading-none mb-6">
                UPGRADE<br />YOUR<br />BIOLOGY
              </h1>
              <p className="font-['Sarala:Bold',sans-serif] text-white text-2xl mb-4">
                WELCOME TO THE FUTURE
              </p>
              <p className="font-['Sarala:Regular',sans-serif] text-white/80 text-lg mb-8 max-w-lg">
                Unlock your peak potential with cutting-edge biohacking technology. From red light therapy to neurostimulation, we bring you the tools to optimize your performance.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-3 bg-white text-black font-['Sarala:Bold',sans-serif] px-8 py-4 rounded-full hover:bg-white/90 transition-colors"
              >
                Explore Products
                <ArrowRight size={20} />
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative hidden lg:block">
              <div className="relative">
                <img
                  src={imgMainImage}
                  alt="Hero"
                  className="w-full h-auto rounded-3xl"
                />
                {/* Decorative circles */}
                <div className="absolute top-8 -right-8 w-16 h-16">
                  <img src={imgEllipse5} alt="" className="w-full h-full opacity-50" />
                </div>
                <div className="absolute bottom-12 -left-8 w-20 h-20">
                  <img src={imgEllipse5} alt="" className="w-full h-full opacity-30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <h2 className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl lg:text-6xl text-center mb-16">
            WHY BIOHACK TECH
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
              >
                <feature.icon className="text-white w-12 h-12 mb-4" />
                <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-3">
                  {feature.title}
                </h3>
                <p className="font-['Sarala:Regular',sans-serif] text-white/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-['Race_Sport:Regular',sans-serif] text-white text-4xl lg:text-6xl mb-6">
            READY TO TRANSFORM?
          </h2>
          <p className="font-['Sarala:Regular',sans-serif] text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of biohackers optimizing their performance with our premium technology.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-3 bg-white text-black font-['Sarala:Bold',sans-serif] px-10 py-5 rounded-full hover:bg-white/90 transition-colors text-lg"
          >
            Shop Now
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}