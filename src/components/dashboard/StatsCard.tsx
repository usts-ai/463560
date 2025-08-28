import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  change, 
  isPositive = true, 
  icon,
  color 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -5,
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
        transition: { duration: 0.3 }
      }}
      className="bg-white rounded-xl shadow-md p-6 relative overflow-hidden"
    >
      <div className={`absolute right-0 top-0 h-full w-2 ${color}`} />
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
          {icon}
        </div>
      </div>
      {change && (
        <div className="flex items-center">
          <div className={`flex items-center ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            <span className="text-xs font-medium">
              {isPositive ? '↑' : '↓'} {change}
            </span>
          </div>
          <span className="text-xs text-gray-500 ml-2">vs mois précédent</span>
        </div>
      )}
    </motion.div>
  );
};

export default StatsCard;
