export const SPACES = [
  { id: 's1', name: "The Station", city: "Ariana", price: "25DT", status: "Disponible", type: "Poste Nomade" },
  { id: 's2', name: "Startup Haus", city: "Tunis", price: "40DT", status: "Complet", type: "Bureau Privé" },
  { id: 's3', name: "Cogite", city: "Lac 1", price: "35DT", status: "Disponible", type: "Salle de Réunion" }
];


export const EVENTS = [
  { id: 'e1', title: "Workshop React & PHP", date: "12 Avril", location: "The Station" },
  { id: 'e2', title: "Networking Night", date: "20 Avril", location: "Cloud Desktop" },
];

// Sidebar navigation with sections + hints
export const NAV_SECTIONS = [
  {
    title: "MAIN",
    items: [
      { id: 'explore', label: 'Explorer', icon: '🏢', hint: 'Trouver un espace' },
      { id: 'booking', label: 'Réservations', icon: '📅', hint: 'Tes demandes & réservations' },
      { id: 'community', label: 'Communauté', icon: '👥', hint: 'Événements & networking' },
      { id: 'messages', label: 'Messages', icon: '💬', hint: 'Discussions & support' },
    ],
  },
  {
    title: "PRO",
    items: [
      { id: 'worker', label: 'Espace Pro', icon: '🛠️', hint: 'Dashboard manager' },
    ],
  },
];