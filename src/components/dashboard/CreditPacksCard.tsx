import React from 'react';
import { motion } from 'framer-motion';
import { FiVideo, FiPackage, FiStar } from 'react-icons/fi';

interface CreditPack {
  id: number;
  name: string;
  credits: number;
  price: string;
  isPopular?: boolean;
  features: string[];
}

interface CreditPacksCardProps {
  packs: CreditPack[];
}

const CreditPacksCard: React.FC<CreditPacksCardProps> = ({ packs }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800">Packs de crédits</h3>
        <p className="text-sm text-gray-500 mt-1">
          Achetez des crédits pour commander vos vidéos marketing
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {packs.map((pack, index) => (
          <motion.div
            key={pack.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.03,
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              transition: { duration: 0.2 }
            }}
            className={`border rounded-lg p-5 relative ${
              pack.isPopular ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-20' : 'border-gray-200'
            }`}
          >
            {pack.isPopular && (
              <div className="absolute -top-3 right-5">
                <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                  <FiStar className="mr-1 h-3 w-3" />
                  Populaire
                </span>
              </div>
            )}

            <div className="flex items-center mb-3">
              <div className="p-2 rounded-full bg-blue-100 text-blue-600 mr-3">
                <FiPackage className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-gray-900">{pack.name}</h4>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-gray-900">{pack.price}</span>
                <span className="text-sm text-gray-500 ml-2">/ pack</span>
              </div>
              <div className="flex items-center mt-2 text-sm text-blue-600 font-medium">
                <FiVideo className="mr-2 h-4 w-4" />
                {pack.credits} crédits
              </div>
            </div>

            <ul className="space-y-2 mb-5">
              {pack.features.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center text-sm text-gray-600"
                >
                  <svg className="h-4 w-4 text-green-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-2 px-4 rounded-lg font-medium text-center transition-colors duration-200 ${
                pack.isPopular
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              }`}
            >
              Acheter maintenant
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CreditPacksCard;
