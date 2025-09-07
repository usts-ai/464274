import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const buttonVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        delay: 0.6,
        type: "spring" as const,
        stiffness: 200,
        damping: 10
      }
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0px 0px 8px rgb(64,224,208)",
      transition: { 
        type: "spring" as const, 
        stiffness: 400, 
        damping: 10
      }
    },
    tap: { scale: 0.95 }
  };

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-[#050B1F]">
      {/* Background animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-opacity-20"
            style={{
              background: 'linear-gradient(45deg, #40E0D0, #007BFF)',
              width: Math.random() * 150 + 50,
              height: Math.random() * 150 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(8px)',
              zIndex: 1
            }}
            initial={{ 
              scale: 0, 
              opacity: 0.2 + Math.random() * 0.3
            }}
            animate={{
              scale: 0.8 + Math.random() * 0.4,
              opacity: [0.2, 0.3, 0.2],
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[#050B1F] bg-opacity-80 z-2" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <motion.div 
            className="lg:w-1/2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white leading-tight"
            >
              Explorez et <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#007BFF]">Conquérez</span> le Monde
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-300 mb-8 max-w-xl"
            >
              Découvrez notre carte interactive 2D/3D, collectionnez des territoires, échangez avec d'autres joueurs et gagnez des récompenses exclusives.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={containerVariants}
            >
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="px-8 py-3 bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white font-medium rounded-full shadow-lg"
              >
                Commencer l'aventure
              </motion.button>
              
              <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="px-8 py-3 bg-transparent border-2 border-[#40E0D0] text-white font-medium rounded-full hover:bg-[#40E0D0] hover:bg-opacity-10 transition-colors duration-300"
              >
                En savoir plus
              </motion.button>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  </motion.div>
                ))}
              </div>
              <motion.p 
                variants={itemVariants} 
                className="text-gray-300"
              >
                <span className="text-white font-bold">+2500</span> joueurs actifs
              </motion.p>
            </motion.div>
          </motion.div>
          
          {/* Image with 3D animation effect */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative">
              <motion.div 
                className="w-full h-[400px] md:h-[500px] bg-gradient-to-r from-[#40E0D0]/20 to-[#007BFF]/20 rounded-xl overflow-hidden relative shadow-xl"
                animate={{ rotateY: [0, 5, 0, -5, 0] }}
                transition={{ 
                  duration: 10, 
                  repeat: Infinity, 
                  repeatType: "loop" 
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-center"
                  >
                    <div className="text-6xl mb-4">🌎</div>
                    <div className="bg-clip-text text-transparent bg-gradient-to-r from-[#40E0D0] to-[#007BFF]">
                      Globe Interactive
                    </div>
                  </motion.div>
                </div>
                
                {/* Floating particles */}
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 rounded-full bg-[#40E0D0]"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      opacity: 0.2 + Math.random() * 0.3,
                      scale: 0.5 + Math.random() * 0.5
                    }}
                    animate={{
                      y: [0, Math.random() * 40 - 20, 0],
                      x: [0, Math.random() * 40 - 20, 0],
                      opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                      duration: 4 + Math.random() * 6,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />
                ))}
              </motion.div>
              
              {/* Floating badges */}
              {[
                { text: "Marketplace", color: "from-purple-500 to-pink-500", x: "-10%", y: "10%", delay: 1.2 },
                { text: "Récompenses", color: "from-amber-500 to-red-500", x: "85%", y: "20%", delay: 1.5 },
                { text: "Collection", color: "from-emerald-500 to-teal-500", x: "75%", y: "85%", delay: 1.8 },
                { text: "Jeu Mondial", color: "from-blue-500 to-indigo-500", x: "-5%", y: "70%", delay: 2.1 },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  className={`absolute bg-gradient-to-r ${badge.color} text-white text-sm font-medium px-3 py-1 rounded-full shadow-lg`}
                  style={{ left: badge.x, top: badge.y }}
                  initial={{ opacity: 0, scale: 0.8, x: 0, y: 0 }}
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  transition={{ delay: badge.delay, duration: 0.5 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {badge.text}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
