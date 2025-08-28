import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiCheck, FiArrowRight } from 'react-icons/fi';

const VipFeatureCard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl shadow-lg p-6 text-white overflow-hidden relative"
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white bg-opacity-10" />
      <div className="absolute -left-5 -bottom-5 w-24 h-24 rounded-full bg-white bg-opacity-10" />
      
      <div className="flex items-center mb-4">
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="bg-yellow-300 p-2 rounded-full mr-3"
        >
          <FiStar className="h-5 w-5 text-yellow-800" />
        </motion.div>
        <h3 className="text-xl font-bold">Programme VIP</h3>
      </div>
      
      <p className="mb-6 text-white text-opacity-90 z-10 relative">
        Accédez à des services exclusifs et à un traitement prioritaire pour vos projets vidéo.
      </p>
      
      <div className="space-y-3 mb-6">
        {[
          "Délai de livraison express",
          "Retouches illimitées",
          "Manager de compte dédié",
          "Accès aux modèles premium"
        ].map((feature, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-center"
          >
            <div className="bg-white bg-opacity-20 rounded-full p-1 mr-2">
              <FiCheck className="h-4 w-4" />
            </div>
            <span>{feature}</span>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center space-x-2 bg-white text-purple-700 font-medium py-2 px-4 rounded-lg w-full"
      >
        <span>Découvrir les avantages VIP</span>
        <FiArrowRight />
      </motion.button>
    </motion.div>
  );
};

export default VipFeatureCard;
