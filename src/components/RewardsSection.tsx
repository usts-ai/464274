import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Reward {
  id: string;
  name: string;
  description: string;
  points: number;
  image: string;
  claimed: boolean;
}

const RewardsSection: React.FC = () => {
  const [rewards] = useState<Reward[]>([
    {
      id: '1',
      name: 'Débutant Explorateur',
      description: 'Collectionnez 5 pays différents',
      points: 500,
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80',
      claimed: true,
    },
    {
      id: '2',
      name: 'Conquérant Régional',
      description: 'Possédez tous les pays d\'un continent',
      points: 1000,
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80',
      claimed: false,
    },
    {
      id: '3',
      name: 'Collectionneur Expert',
      description: 'Collectionnez 20 pays de rareté "Rare"',
      points: 2000,
      image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80',
      claimed: false,
    },
    {
      id: '4',
      name: 'Marchand de l\'année',
      description: 'Réalisez 50 transactions sur la marketplace',
      points: 1500,
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80',
      claimed: false,
    },
  ]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: 'spring' as const,
        stiffness: 100,
      } 
    }
  };

  return (
    <section id="rewards" className="py-20 px-4 bg-gradient-to-b from-[#050B1F] to-[#0D1B3A] text-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FFA500] to-[#FF6347]">
              Système de Récompenses
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Accomplissez des missions, collectionnez des pays, et débloquez des récompenses exclusives pour votre progression dans le jeu.
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div 
          className="mb-14 max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-between mb-2 text-sm">
            <span className="font-medium">Niveau actuel: 3</span>
            <span className="text-gray-400">Progression: 1500 / 2500 points</span>
          </div>
          <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#FFA500] to-[#FF6347]"
              style={{ width: '60%' }}
              initial={{ width: '0%' }}
              whileInView={{ width: '60%' }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            />
          </div>
          <div className="mt-1 text-xs text-right text-gray-400">
            Prochain niveau dans 1000 points
          </div>
        </motion.div>

        {/* Rewards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {rewards.map((reward) => (
            <motion.div
              key={reward.id}
              variants={itemVariants}
              className={`bg-gray-900 bg-opacity-60 rounded-xl overflow-hidden shadow-xl border ${reward.claimed ? 'border-yellow-500' : 'border-gray-800'}`}
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                  <img 
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-full object-cover"
                  />
                  {reward.claimed && (
                    <div className="absolute top-0 right-0 m-2 px-2 py-1 bg-yellow-500 text-black text-xs font-bold rounded shadow">
                      OBTENU
                    </div>
                  )}
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{reward.name}</h3>
                    <p className="text-gray-400 mb-4">{reward.description}</p>
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-2">✦</span>
                      <span className="font-medium">{reward.points} points</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        reward.claimed
                          ? 'bg-gray-700 text-gray-300 cursor-default'
                          : 'bg-gradient-to-r from-[#FFA500] to-[#FF6347] text-white'
                      }`}
                      disabled={reward.claimed}
                    >
                      {reward.claimed ? 'Déjà réclamé' : 'Réclamer'}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Pulsing Chest Animation */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block relative"
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 0 0px rgba(255, 165, 0, 0)",
                "0 0 0 10px rgba(255, 165, 0, 0.2)",
                "0 0 0 0px rgba(255, 165, 0, 0)"
              ]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatType: "loop" 
            }}
          >
            <div className="text-6xl mb-4">🏆</div>
          </motion.div>
          <h3 className="text-2xl font-bold mb-3">Débloquez des récompenses spéciales</h3>
          <p className="text-gray-400 max-w-md mx-auto mb-6">
            Accomplissez les objectifs du jeu pour débloquer des coffres contenant des récompenses exclusives et des pays rares.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-[#FFA500] to-[#FF6347] text-white font-medium rounded-full shadow-lg"
          >
            Voir toutes les récompenses
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default RewardsSection;
