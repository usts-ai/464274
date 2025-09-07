import React from 'react';
import { motion } from 'framer-motion';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const FeaturesSection: React.FC = () => {
  const features: Feature[] = [
    {
      id: '1',
      title: 'Carte Interactive 2D/3D',
      description: 'Explorez une carte du monde interactive avec des visualisations en 2D et 3D, utilisez le zoom et naviguez entre les pays.',
      icon: '🌍'
    },
    {
      id: '2',
      title: 'Marketplace Intégrée',
      description: 'Achetez, vendez et échangez vos cartes avec d\'autres joueurs. Suivez vos transactions et gérez votre portefeuille.',
      icon: '💱'
    },
    {
      id: '3',
      title: 'Système de Progression',
      description: 'Gagnez des points d\'expérience, montez en niveau et débloquez des fonctionnalités exclusives au fur et à mesure de votre progression.',
      icon: '📈'
    },
    {
      id: '4',
      title: 'Récompenses et Bonus',
      description: 'Collectionnez des anneaux, ouvrez des coffres bonus et débloquez des récompenses spéciales en accomplissant des objectifs.',
      icon: '🏆'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="features" className="py-20 px-4 bg-gradient-to-b from-[#0D1B3A] to-[#050B1F] text-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#40E0D0] to-[#007BFF]">
              Fonctionnalités Principales
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Découvrez ce qui fait de notre plateforme une expérience de jeu unique et immersive pour tous les joueurs.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 h-full"
            >
              <div className="flex items-start">
                <motion.div 
                  className="flex-shrink-0 mr-4 p-3 bg-gradient-to-br from-[#40E0D0]/20 to-[#007BFF]/20 rounded-lg"
                  whileHover={{ 
                    rotate: [0, 10, -10, 0],
                    scale: 1.05,
                    transition: { duration: 0.5 } 
                  }}
                >
                  <span className="text-3xl" role="img" aria-label={feature.title}>
                    {feature.icon}
                  </span>
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistiques */}
        <motion.div 
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { label: 'Pays disponibles', value: '196' },
            { label: 'Joueurs actifs', value: '2,500+' },
            { label: 'Transactions/jour', value: '1,200+' },
            { label: 'Cartes échangées', value: '50,000+' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-4 bg-gray-900 bg-opacity-50 rounded-lg"
            >
              <motion.div 
                className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#007BFF] mb-2"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + 0.1 * i, duration: 0.5 }}
                viewport={{ once: true }}
              >
                {stat.value}
              </motion.div>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call-to-action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-3">Prêt à commencer votre aventure ?</h3>
          <p className="text-gray-400 max-w-md mx-auto mb-6">
            Rejoignez des milliers d'explorateurs et commencez à construire votre collection dès aujourd'hui.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white font-medium rounded-full shadow-lg"
          >
            Créer un compte gratuitement
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
