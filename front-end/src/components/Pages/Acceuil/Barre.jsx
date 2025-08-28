import React, { useState } from 'react';
import { Bed } from 'lucide-react'; // Icône chambre (lucide-react)

const Barre = () => {
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [numPeople, setNumPeople] = useState(1);

  const handleSearch = () => {
    // Logique de recherche ici (par exemple, envoyer les données à une API)
    console.log("Recherche:", { location, startDate, endDate, numPeople });
  };

  return (
    <div className="bg-gray-100 py-4 px-6 shadow-md rounded-lg">
      <div className="flex flex-wrap justify-between items-center gap-4">
        {/* Section 1: Lieu de recherche */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Bed className="text-gray-600 text-xl" />
          <input
            type="text"
            placeholder="Lieu de recherche"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Section 2: Dates */}
        <div className="flex space-x-4 w-full sm:w-auto">
          <div className="flex flex-col">
            <label className="text-sm text-gray-700">Date de début</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-700">Date de fin</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Section 3: Nombre de personnes */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <label className="text-sm text-gray-700">Nombre de personnes</label>
          <input
            type="number"
            min="1"
            value={numPeople}
            onChange={(e) => setNumPeople(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Section 4: Bouton Rechercher */}
        <div className="w-full sm:w-auto">
          <button
            onClick={handleSearch}
            className="w-full sm:w-auto bg-red-600 text-white py-2 px-6 rounded-lg hover:bg-red-700 focus:outline-none"
          >
            Rechercher
          </button>
        </div>
      </div>
    </div>
  );
};

export default Barre;
