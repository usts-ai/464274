import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Carte Interactive', href: '#map' },
    { name: 'Marketplace', href: '#marketplace' },
    { name: 'Récompenses', href: '#rewards' },
    { name: 'Classement', href: '#leaderboard' },
  ];

  const headerVariants = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const menuItemVariants = {
    initial: { opacity: 0, y: -20 },
    animate: (i: number) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.3, 
        delay: 0.1 * i 
      } 
    }),
    hover: { 
      scale: 1.05, 
      color: '#40E0D0', 
      transition: { duration: 0.2 }
    }
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black bg-opacity-90 shadow-lg py-2' : 'bg-transparent py-4'}`}
      variants={headerVariants}
      initial="initial"
      animate="animate"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-white font-bold text-xl md:text-2xl mr-2">
              <span className="text-[#40E0D0]">Globe</span>Quest
            </div>
          </motion.div>

          {/* Menu pour desktop */}
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {menuItems.map((item, i) => (
                <motion.li key={item.name} custom={i} variants={menuItemVariants} initial="initial" animate="animate" whileHover="hover">
                  <a 
                    href={item.href} 
                    className="text-white hover:text-[#40E0D0] transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Bouton de connexion */}
          <motion.div 
            className="hidden md:block"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <button className="bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition duration-300">
              Se connecter
            </button>
          </motion.div>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button 
              className="text-white focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <motion.div 
          className="md:hidden absolute right-0 top-full w-full"
          initial="closed"
          animate={mobileMenuOpen ? "open" : "closed"}
          variants={mobileMenuVariants}
        >
          <div className="bg-black bg-opacity-90 shadow-lg rounded-b-lg">
            <ul className="py-2 px-4">
              {menuItems.map((item, i) => (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="my-2"
                >
                  <a 
                    href={item.href} 
                    className="block text-white hover:text-[#40E0D0] py-2 transition-colors duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: menuItems.length * 0.1 }}
                className="mt-4 mb-2"
              >
                <button className="w-full bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white px-6 py-2 rounded-full font-medium">
                  Se connecter
                </button>
              </motion.li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
