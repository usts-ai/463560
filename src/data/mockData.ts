import React from 'react';
import { FiBarChart2, FiCreditCard, FiVideo, FiUsers } from 'react-icons/fi';

// Données des statistiques du dashboard
export const statsData = [
  {
    id: 1,
    title: 'Total Commandes',
    value: '248',
    change: '12%',
    isPositive: true,
    icon: React.createElement(FiBarChart2, { className: "h-5 w-5 text-blue-600" }),
    color: 'bg-blue-500',
  },
  {
    id: 2,
    title: 'Crédits Disponibles',
    value: '156',
    change: '18%',
    isPositive: true,
    icon: React.createElement(FiCreditCard, { className: "h-5 w-5 text-purple-600" }),
    color: 'bg-purple-500',
  },
  {
    id: 3,
    title: 'Vidéos Livrées',
    value: '184',
    change: '5%',
    isPositive: true,
    icon: React.createElement(FiVideo, { className: "h-5 w-5 text-green-600" }),
    color: 'bg-green-500',
  },
  {
    id: 4,
    title: 'Clients Actifs',
    value: '42',
    change: '3%',
    isPositive: false,
    icon: React.createElement(FiUsers, { className: "h-5 w-5 text-orange-600" }),
    color: 'bg-orange-500',
  },
];

// Données des commandes récentes
export const recentOrdersData = [
  {
    id: 'VM-1089',
    project: 'Vidéo présentation produit',
    client: 'Tech Solutions SA',
    date: '26 août 2025',
    amount: '450 €',
    status: 'completed' as const,
  },
  {
    id: 'VM-1088',
    project: 'Publicité réseau social',
    client: 'Mode Élégance',
    date: '25 août 2025',
    amount: '280 €',
    status: 'in-progress' as const,
  },
  {
    id: 'VM-1087',
    project: 'Animation logo',
    client: 'Startup Innovante',
    date: '24 août 2025',
    amount: '180 €',
    status: 'in-progress' as const,
  },
  {
    id: 'VM-1086',
    project: 'Vidéo explicative',
    client: 'Assurances Protect',
    date: '23 août 2025',
    amount: '520 €',
    status: 'issue' as const,
  },
  {
    id: 'VM-1085',
    project: 'Témoignage client',
    client: 'Bio Nature SARL',
    date: '22 août 2025',
    amount: '350 €',
    status: 'pending' as const,
  },
];

// Données des packs de crédits
export const creditPacksData = [
  {
    id: 1,
    name: 'Pack Démarrage',
    credits: 10,
    price: '99 €',
    features: ['1 vidéo standard', 'Délai de 5 jours', 'Une révision incluse'],
  },
  {
    id: 2,
    name: 'Pack Business',
    credits: 25,
    price: '225 €',
    isPopular: true,
    features: ['3 vidéos premium', 'Délai de 3 jours', 'Trois révisions incluses', 'Musique premium'],
  },
  {
    id: 3,
    name: 'Pack Enterprise',
    credits: 50,
    price: '399 €',
    features: ['Vidéos illimitées', 'Délai express', 'Révisions illimitées', 'Support prioritaire'],
  },
];

// Données des messages du support
export const supportMessagesData = [
  {
    id: 1,
    sender: 'support' as const,
    content: 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?',
    timestamp: '10:02',
  },
  {
    id: 2,
    sender: 'user' as const,
    content: 'J\'ai une question concernant ma dernière commande de vidéo.',
    timestamp: '10:05',
  },
  {
    id: 3,
    sender: 'support' as const,
    content: 'Bien sûr, pouvez-vous me donner le numéro de la commande ?',
    timestamp: '10:06',
  },
  {
    id: 4,
    sender: 'user' as const,
    content: 'C\'est la commande VM-1086.',
    timestamp: '10:08',
  },
  {
    id: 5,
    sender: 'support' as const,
    content: 'Je vois, il y a eu un léger retard sur cette commande. Notre équipe est en train de finaliser votre vidéo. Elle sera disponible d\'ici demain.',
    timestamp: '10:10',
  },
  {
    id: 6,
    sender: 'user' as const,
    content: 'Merci pour cette information !',
    timestamp: '10:12',
  },
];

// Données des graphiques
export const chartData = {
  weekly: {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Commandes',
        data: [18, 25, 20, 30, 28, 15, 12],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
      {
        label: 'Livraisons',
        data: [15, 20, 18, 25, 22, 10, 10],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        tension: 0.3,
      },
    ],
  },
  revenue: {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
    datasets: [
      {
        label: 'Revenus (€)',
        data: [12000, 19000, 15000, 21000, 18000, 24000, 22000, 26000],
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderRadius: 6,
      },
    ],
  },
  creditUsage: {
    labels: ['Vidéos Produits', 'Animations Logo', 'Publicités', 'Explicatifs', 'Témoignages', 'Autres'],
    datasets: [
      {
        label: 'Crédits utilisés',
        data: [38, 22, 15, 12, 8, 5],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(147, 51, 234, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(107, 114, 128, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  },
};
