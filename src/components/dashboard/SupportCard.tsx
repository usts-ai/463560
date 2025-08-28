import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageCircle, FiSend } from 'react-icons/fi';

interface Message {
  id: number;
  sender: 'user' | 'support';
  content: string;
  timestamp: string;
}

interface SupportCardProps {
  messages: Message[];
}

const SupportCard: React.FC<SupportCardProps> = ({ messages }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Support client</h3>
        <div className="flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          <span className="text-sm text-gray-600">En ligne</span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-4 h-64 overflow-y-auto">
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`mb-3 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs rounded-lg py-2 px-4 ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p className="text-xs text-right mt-1 opacity-70">{message.timestamp}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative">
        <input
          type="text"
          placeholder="Écrivez votre message..."
          className="w-full rounded-full border border-gray-200 py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full p-2"
        >
          <FiSend className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SupportCard;
