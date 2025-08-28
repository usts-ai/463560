import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin
} from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center mb-4"
            >
              <div className="h-10 w-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">VM</span>
              </div>
              <span className="text-xl font-bold">VideoMarket</span>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-gray-300 mb-6"
            >
              Votre partenaire pour la création et la livraison de vidéos marketing professionnelles qui transforment votre message en résultats.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              <SocialIcon icon={<FiTwitter />} />
              <SocialIcon icon={<FiInstagram />} />
              <SocialIcon icon={<FiLinkedin />} />
              <SocialIcon icon={<FiYoutube />} />
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <FooterLink text="Accueil" href="#" />
              <FooterLink text="Services" href="#" />
              <FooterLink text="Tarifs" href="#" />
              <FooterLink text="Comment ça marche" href="#" />
              <FooterLink text="FAQ" href="#" />
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <FooterLink text="Conditions générales" href="#" />
              <FooterLink text="Politique de confidentialité" href="#" />
              <FooterLink text="Politique de cookies" href="#" />
              <FooterLink text="Mentions légales" href="#" />
              <FooterLink text="RGPD" href="#" />
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <FiMapPin className="w-5 h-5 mr-3 text-blue-300" />
                <span className="text-gray-300">123 Av. de la République, 75011 Paris</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="w-5 h-5 mr-3 text-blue-300" />
                <span className="text-gray-300">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FiMail className="w-5 h-5 mr-3 text-blue-300" />
                <span className="text-gray-300">contact@videomarket.fr</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-blue-800 mt-12 pt-8 text-center text-sm text-gray-400"
        >
          <p>&copy; {currentYear} VideoMarket. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

interface SocialIconProps {
  icon: React.ReactNode;
}

const SocialIcon: React.FC<SocialIconProps> = ({ icon }) => {
  return (
    <motion.a
      href="#"
      whileHover={{ scale: 1.2, y: -3 }}
      className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
    >
      {icon}
    </motion.a>
  );
};

interface FooterLinkProps {
  text: string;
  href: string;
}

const FooterLink: React.FC<FooterLinkProps> = ({ text, href }) => {
  return (
    <li>
      <motion.a
        href={href}
        whileHover={{ x: 5 }}
        className="text-gray-300 hover:text-blue-300 transition-colors duration-200"
      >
        {text}
      </motion.a>
    </li>
  );
};

export default Footer;
