import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import InteractiveMap from '../components/InteractiveMap';
import FeaturesSection from '../components/FeaturesSection';
import MarketplaceSection from '../components/MarketplaceSection';
import RewardsSection from '../components/RewardsSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050B1F] text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      
      {/* Section Carte Interactive */}
      <div id="map" className="py-20 px-4 bg-gradient-to-b from-[#050B1F] to-[#0D1B3A]">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#40E0D0] to-[#007BFF]">
                Carte Interactive
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explorez le monde avec notre carte interactive. Zoomez, cliquez sur les pays et découvrez de nouvelles régions à conquérir.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <InteractiveMap />
          </div>
        </div>
      </div>
      
      <FeaturesSection />
      <MarketplaceSection />
      <RewardsSection />
      
      {/* Section Call-to-action */}
      <div className="py-20 px-4 bg-gradient-to-b from-[#050B1F] to-[#0D1B3A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-blue-500"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                filter: 'blur(50px)'
              }}
            />
          ))}
        </div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Rejoignez l'Aventure Mondiale Dès Aujourd'hui
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              Commencez à collectionner des territoires, échangez avec d'autres joueurs et partez à la conquête du monde virtuel.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                S'inscrire Gratuitement
              </button>
              <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-full transition-colors duration-300">
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default HomePage;
