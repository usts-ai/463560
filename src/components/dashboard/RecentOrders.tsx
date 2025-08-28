import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiCheck, FiAlertCircle, FiPause } from 'react-icons/fi';

interface Order {
  id: string;
  project: string;
  status: 'completed' | 'in-progress' | 'pending' | 'issue';
  date: string;
  client: string;
  amount: string;
}

interface RecentOrdersProps {
  orders: Order[];
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ orders }) => {
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return <FiCheck className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <FiClock className="w-5 h-5 text-blue-500" />;
      case 'pending':
        return <FiPause className="w-5 h-5 text-yellow-500" />;
      case 'issue':
        return <FiAlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'Complété';
      case 'in-progress':
        return 'En cours';
      case 'pending':
        return 'En attente';
      case 'issue':
        return 'Problème';
      default:
        return '';
    }
  };

  const getStatusClass = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'issue':
        return 'bg-red-100 text-red-800';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Commandes récentes</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Voir toutes
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b">
              <th className="pb-3 font-medium">ID</th>
              <th className="pb-3 font-medium">Projet</th>
              <th className="pb-3 font-medium">Client</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Montant</th>
              <th className="pb-3 font-medium">Statut</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-4 text-sm text-gray-900">#{order.id}</td>
                <td className="py-4 text-sm font-medium text-gray-900">{order.project}</td>
                <td className="py-4 text-sm text-gray-500">{order.client}</td>
                <td className="py-4 text-sm text-gray-500">{order.date}</td>
                <td className="py-4 text-sm font-medium text-gray-900">{order.amount}</td>
                <td className="py-4">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(order.status)}`}>
                      <span className="mr-1">{getStatusIcon(order.status)}</span>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentOrders;
