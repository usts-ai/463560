import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiUser, FiSettings, FiHelpCircle, FiBell } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">VM</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              VideoMarket
            </span>
          </motion.div>
        </div>

        {/* Navigation - Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink href="#" text="Tableau de bord" />
          <NavLink href="#" text="Commandes" />
          <NavLink href="#" text="Mes vidéos" />
          <NavLink href="#" text="Crédits" />
          <NavLink href="#" text="Support" />
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="relative cursor-pointer"
          >
            <FiBell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white cursor-pointer"
          >
            <FiUser className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {menuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg rounded-b-lg mt-3"
        >
          <div className="container mx-auto py-3 px-4 flex flex-col space-y-4">
            <MobileNavLink href="#" text="Tableau de bord" icon={<FiSettings className="w-5 h-5 mr-2" />} />
            <MobileNavLink href="#" text="Commandes" icon={<FiSettings className="w-5 h-5 mr-2" />} />
            <MobileNavLink href="#" text="Mes vidéos" icon={<FiSettings className="w-5 h-5 mr-2" />} />
            <MobileNavLink href="#" text="Crédits" icon={<FiSettings className="w-5 h-5 mr-2" />} />
            <MobileNavLink href="#" text="Support" icon={<FiHelpCircle className="w-5 h-5 mr-2" />} />
            
            <div className="border-t pt-3 mt-2">
              <MobileNavLink href="#" text="Mon profil" icon={<FiUser className="w-5 h-5 mr-2" />} />
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

interface NavLinkProps {
  href: string;
  text: string;
}

const NavLink: React.FC<NavLinkProps> = ({ href, text }) => {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.05 }}
      className="font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
    >
      {text}
    </motion.a>
  );
};

interface MobileNavLinkProps {
  href: string;
  text: string;
  icon: React.ReactNode;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ href, text, icon }) => {
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.98 }}
      className="flex items-center py-2 font-medium text-gray-700"
    >
      {icon}
      {text}
    </motion.a>
  );
};

export default Header;
