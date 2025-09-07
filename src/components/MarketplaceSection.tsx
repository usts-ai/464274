import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Types pour notre marketplace
interface Card {
  id: string;
  name: string;
  country: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  price: number;
  owned: boolean;
  image: string; // URL de l'image
}

const MarketplaceSection: React.FC = () => {
  // Données mockées pour notre marketplace
  const cards: Card[] = [
    {
      id: '1',
      name: 'France',
      country: 'France',
      rarity: 'rare',
      price: 250,
      owned: false,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80',
    },
    {
      id: '2',
      name: 'Japon',
      country: 'Japon',
      rarity: 'legendary',
      price: 450,
      owned: false,
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80',
    },
    {
      id: '3',
      name: 'Brésil',
      country: 'Brésil',
      rarity: 'uncommon',
      price: 150,
      owned: true,
      image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80',
    },
    {
      id: '4',
      name: 'États-Unis',
      country: 'États-Unis',
      rarity: 'rare',
      price: 300,
      owned: false,
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&q=80',
    },
    {
      id: '5',
      name: 'Australie',
      country: 'Australie',
      rarity: 'uncommon',
      price: 120,
      owned: false,
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80',
    },
    {
      id: '6',
      name: 'Inde',
      country: 'Inde',
      rarity: 'common',
      price: 80,
      owned: true,
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80',
    },
  ];
  
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  
  // Filtrer les cartes en fonction du filtre actif
  const filteredCards = activeFilter === 'all'
    ? cards
    : activeFilter === 'owned'
    ? cards.filter(card => card.owned)
    : cards.filter(card => !card.owned);
    
  // Couleurs pour les différentes raretés
  const rarityColors = {
    common: 'from-gray-400 to-gray-300',
    uncommon: 'from-green-400 to-green-300',
    rare: 'from-blue-400 to-blue-500',
    legendary: 'from-purple-500 to-pink-500',
  };
  
  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };
  
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: 'spring' as const,
        stiffness: 100,
      } 
    },
    hover: { 
      y: -10,
      scale: 1.05,
      transition: { 
        type: 'spring' as const, 
        stiffness: 300,
        damping: 10
      }
    }
  };
  
  const tabVariants = {
    inactive: { color: '#A0AEC0', scale: 1 },
    active: { 
      color: '#40E0D0', 
      scale: 1.1,
      transition: { type: 'spring' as const, stiffness: 300, damping: 10 }
    }
  };

  return (
    <section id="marketplace" className="py-20 px-4 bg-gradient-to-b from-[#0D1B3A] to-[#050B1F] text-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#40E0D0] to-[#007BFF]">
              Marketplace
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Achetez, vendez et collectionnez des territoires du monde entier. Plus vous possédez de territoires, plus vous gagnez de récompenses !
          </p>
        </motion.div>
        
        {/* Filtres */}
        <motion.div 
          className="flex justify-center mb-8 space-x-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {['all', 'owned', 'market'].map((filter) => (
            <motion.button
              key={filter}
              variants={tabVariants}
              initial="inactive"
              animate={activeFilter === filter ? "active" : "inactive"}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full font-medium ${
                activeFilter === filter 
                  ? 'bg-gray-800 shadow-lg' 
                  : 'bg-transparent'
              }`}
            >
              {filter === 'all' ? 'Tous' : filter === 'owned' ? 'Mes territoires' : 'Marché'}
            </motion.button>
          ))}
        </motion.div>
        
        {/* Cartes */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredCard(card.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="bg-gray-900 bg-opacity-80 rounded-xl overflow-hidden shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
                  style={{ 
                    transform: hoveredCard === card.id ? 'scale(1.1)' : 'scale(1)'
                  }}
                />
                <div className={`absolute top-0 right-0 m-2 px-2 py-1 rounded-md text-xs font-bold bg-gradient-to-r ${rarityColors[card.rarity]} text-white shadow-lg`}>
                  {card.rarity === 'common' ? 'Commun' : 
                   card.rarity === 'uncommon' ? 'Peu commun' : 
                   card.rarity === 'rare' ? 'Rare' : 
                   'Légendaire'}
                </div>
                {card.owned && (
                  <div className="absolute bottom-0 left-0 m-2 px-2 py-1 bg-green-500 text-white text-xs font-semibold rounded-md">
                    Possédé
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">{card.name}</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">✦</span>
                    <span>{card.price}</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-2 rounded-lg font-medium transition duration-300 ${
                      card.owned
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white'
                    }`}
                  >
                    {card.owned ? 'Vendre' : 'Acheter'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full font-medium transition duration-300"
          >
            Voir plus de territoires
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketplaceSection;
