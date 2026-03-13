import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Target, Zap, Users } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#171717] to-[#131313]">
      <Header />

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="font-['Race_Sport:Regular',sans-serif] text-white text-5xl lg:text-7xl mb-6">
              ABOUT BIOHACK TECH
            </h1>
            <p className="font-['Sarala:Regular',sans-serif] text-white/80 text-lg lg:text-xl">
              We're on a mission to make cutting-edge biohacking technology accessible to everyone
              seeking to optimize their physical and mental performance.
            </p>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <Target className="text-white w-12 h-12 mx-auto mb-4" />
              <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-3">
                Our Mission
              </h3>
              <p className="font-['Sarala:Regular',sans-serif] text-white/70">
                To democratize access to premium biohacking technology and empower individuals
                to reach their peak potential.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <Zap className="text-white w-12 h-12 mx-auto mb-4" />
              <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-3">
                Quality First
              </h3>
              <p className="font-['Sarala:Regular',sans-serif] text-white/70">
                We carefully curate only the highest quality, science-backed biohacking
                devices and technologies.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
              <Users className="text-white w-12 h-12 mx-auto mb-4" />
              <h3 className="font-['Sarala:Bold',sans-serif] text-white text-xl mb-3">
                Community Driven
              </h3>
              <p className="font-['Sarala:Regular',sans-serif] text-white/70">
                Join thousands of biohackers who trust us to provide the tools for
                their optimization journey.
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-12">
            <h2 className="font-['Race_Sport:Regular',sans-serif] text-white text-3xl lg:text-4xl mb-6">
              OUR STORY
            </h2>
            <div className="space-y-4 font-['Sarala:Regular',sans-serif] text-white/70 text-lg">
              <p>
                Biohack Tech was founded in 2024 by a team of biohacking enthusiasts who were
                frustrated by the difficulty of sourcing reliable, high-quality enhancement
                technology.
              </p>
              <p>
                We started with a simple mission: make premium biohacking devices accessible
                through a streamlined dropshipping model that eliminates overhead while
                maintaining the highest quality standards.
              </p>
              <p>
                Today, we're proud to serve a growing community of individuals committed to
                optimizing their biology, from weekend warriors to serious performance athletes
                and longevity enthusiasts.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
