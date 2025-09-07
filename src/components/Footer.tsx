import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Twitter', href: '#', icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5 0-.28-.03-.56-.08-.83A7.72 7.72 0 0 0 23 3z' },
    { name: 'Facebook', href: '#', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
    { name: 'Instagram', href: '#', icon: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 21h9a6 6 0 0 0 6-6v-9a6 6 0 0 0-6-6h-9a6 6 0 0 0-6 6v9a6 6 0 0 0 6 6z' },
    { name: 'Discord', href: '#', icon: 'M21 16.5c0 .38-.1.75-.29 1.01-.19.26-.46.41-.64.44l-1.91.19c-.47.06-1.23.12-2.25.12-1.39 0-2.25-.33-2.76-.77l.84-1.46c.37.23.89.3 1.82.3h.2c.46 0 1.1-.03 1.44-.07l.26-.03c-.17-.21-.43-.51-.69-.92-.25-.4-.47-.81-.63-1.22-.46.26-1.01.41-1.58.41-1.03 0-1.99-.36-2.78-.92-.8-.56-1.49-1.34-1.97-2.25-.48-.91-.76-1.92-.76-2.93 0-1.01.28-2.03.76-2.94.48-.91 1.17-1.7 1.97-2.25.79-.56 1.75-.91 2.78-.91 1.03 0 2 .35 2.79.91.8.56 1.49 1.34 1.98 2.25.48.91.76 1.93.76 2.94 0 1.71-.83 3.3-2.12 4.22.05.1.16.3.31.54.24.38.56.8 1.02 1.21.37.33.67.5 1 .53.82-.11 1.38-.53 1.38-1.07V6.73c0-.8-.36-1.41-.77-1.84C17.22 4.46 16.5 4.24 16 4.24c-.16 0-.32.02-.48.06-.3.08-.6.25-.84.41-.57.37-.92.89-.92 1.37v6c0 .73.25 1.21.57 1.55.32.33.8.58 1.56.69-.2-.39-.34-.75-.44-1.07-.11-.29-.18-.56-.21-.79-.02-.14-.03-.25-.03-.31 0-.39.14-.77.42-1.08.28-.31.66-.51 1.09-.51.43 0 .81.2 1.09.51.28.31.42.69.42 1.08 0 .04 0 .15-.01.28-.02.22-.07.47-.16.75-.08.25-.19.52-.33.78-.14.27-.3.53-.5.79-.19.25-.4.48-.62.67-.24.2-.49.36-.76.47' },
  ];

  const footerItems = [
    { title: 'Aide', links: ['FAQ', 'Support', 'Contact', 'Statut du jeu'] },
    { title: 'Communauté', links: ['Forum', 'Discord', 'Blog', 'Événements'] },
    { title: 'Légal', links: ['Conditions d\'utilisation', 'Politique de confidentialité', 'CGV', 'Cookies'] },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2,
        duration: 0.5 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 150 } },
    hover: { scale: 1.2, rotate: [0, 5, -5, 0], transition: { duration: 0.3 } }
  };

  return (
    <motion.footer 
      className="bg-gradient-to-b from-[#050B1F] to-[#0D1B3A] text-white pt-12 pb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo et description */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-4"
          >
            <motion.div variants={itemVariants} className="text-2xl font-bold">
              <span className="text-[#40E0D0]">Globe</span>Quest
            </motion.div>
            <motion.p variants={itemVariants} className="text-gray-400 max-w-xs">
              Explorez le monde des mini-jeux en ligne avec une carte interactive en 2D et 3D. Collectionnez, échangez et gagnez des récompenses!
            </motion.p>
            
            {/* Réseaux sociaux */}
            <motion.div 
              className="flex space-x-4 mt-6" 
              variants={containerVariants}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-300"
                  variants={iconVariants}
                  whileHover="hover"
                  aria-label={social.name}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="text-[#40E0D0]"
                  >
                    <path d={social.icon}></path>
                  </svg>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Liens du footer */}
          {footerItems.map((column) => (
            <motion.div
              key={column.title}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="space-y-4"
            >
              <motion.h3 
                variants={itemVariants} 
                className="text-lg font-semibold text-[#40E0D0]"
              >
                {column.title}
              </motion.h3>
              <motion.ul variants={containerVariants} className="space-y-2">
                {column.links.map((link) => (
                  <motion.li key={link} variants={itemVariants}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-white transition-colors duration-300 block"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div 
          className="mt-10 pt-8 border-t border-gray-800"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div variants={itemVariants} className="mb-6 md:mb-0">
              <h3 className="text-lg font-semibold mb-2">Restez informé</h3>
              <p className="text-gray-400">Recevez les dernières nouveautés et mises à jour</p>
            </motion.div>
            <motion.div 
              variants={itemVariants}
              className="w-full md:w-auto"
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#40E0D0] w-full sm:w-72"
                />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition duration-300"
                >
                  S'abonner
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          className="text-center mt-12 pt-6 border-t border-gray-800 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p>© 2025 GlobeQuest. Tous droits réservés.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
