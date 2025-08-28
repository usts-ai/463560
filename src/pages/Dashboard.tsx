import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/dashboard/StatsCard';
import ChartCard from '../components/dashboard/ChartCard';
import RecentOrders from '../components/dashboard/RecentOrders';
import CreditPacksCard from '../components/dashboard/CreditPacksCard';
import SupportCard from '../components/dashboard/SupportCard';
import VipFeatureCard from '../components/dashboard/VipFeatureCard';
import { 
  statsData, 
  recentOrdersData, 
  creditPacksData, 
  supportMessagesData,
  chartData
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const controls = useAnimation();
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  // Animation pour les sections lors du défilement
  const checkScroll = () => {
    if (window.scrollY > 300) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  // Fonction pour remonter en haut de la page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', checkScroll);
    controls.start({ opacity: 1, y: 0 });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [controls]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pt-24 pb-16">
        {/* Titre de la page avec animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Tableau de bord</h1>
              <p className="text-gray-500 mt-1">Bienvenue sur votre espace de gestion VideoMarket</p>
            </div>
            <div className="mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium flex items-center"
              >
                <span className="mr-2">Nouvelle commande</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Cartes statistiques */}
        <div className="container mx-auto px-4 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map(stat => (
              <StatsCard
                key={stat.id}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                isPositive={stat.isPositive}
                icon={stat.icon}
                color={stat.color}
              />
            ))}
          </div>
        </div>

        {/* Section des graphiques */}
        <div className="container mx-auto px-4 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Activité hebdomadaire"
              subtitle="Commandes et livraisons des 7 derniers jours"
              type="line"
              data={chartData.weekly}
            />
            <ChartCard
              title="Revenus mensuels"
              subtitle="Progression des revenus sur les 8 derniers mois"
              type="bar"
              data={chartData.revenue}
            />
          </div>
        </div>

        {/* Section commandes et crédits */}
        <div className="container mx-auto px-4 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentOrders orders={recentOrdersData} />
            </div>
            <div>
              <VipFeatureCard />
            </div>
          </div>
        </div>

        {/* Section packs de crédits et support */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CreditPacksCard packs={creditPacksData} />
            </div>
            <div>
              <SupportCard messages={supportMessagesData} />
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Bouton pour remonter en haut de la page */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-blue-600 text-white shadow-lg z-50"
        >
          <FiArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </div>
  );
};

export default Dashboard;
