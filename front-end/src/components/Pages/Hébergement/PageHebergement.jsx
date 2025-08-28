import React from 'react';
import { Wifi, Phone, UtensilsCrossed, Tv, BedDouble } from 'lucide-react';
import { Link } from 'react-router-dom';  // Importer Link


const PageHebergement = ({ hebergement }) => {
  return (
    <div className="w-full bg-white shadow-lg rounded-lg p-6 flex flex-row gap-6 mb-6">
      {/* Image */}
      <div className="w-1/3">
        <img src={hebergement.image} alt={hebergement.nom} className="w-full h-full object-cover rounded-md" />
      </div>

      {/* Infos texte */}
      <div className="w-1/3 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">{hebergement.nom}</h2>
          <p className="text-gray-700 mb-2">{hebergement.description}</p>
          <p className="text-gray-600 font-medium mb-4">{hebergement.chambres} chambres</p>
          <div className="w-full h-px bg-gray-300 my-2"></div>
          <div className="flex flex-col gap-2 mt-2 text-gray-700">
            <div className="flex items-center gap-2"><Wifi size={18} /> Wifi gratuit</div>
            <div className="flex items-center gap-2"><Phone size={18} /> Téléphone</div>
            <div className="flex items-center gap-2"><UtensilsCrossed size={18} /> Cuisine équipée</div>
            <div className="flex items-center gap-2"><Tv size={18} /> Télévision</div>
            <div className="flex items-center gap-2"><BedDouble size={18} /> Literie confortable</div>
          </div>
        </div>
      </div>

      {/* Prix + bouton */}
      <div className="w-1/3 flex flex-col justify-between items-end text-right">
        <div>
          <p className="text-3xl font-bold text-[#018B4F] mb-4">{hebergement.prix}</p>
          {/* Bouton redirigeant vers la page de détails de l'hébergement */}
          <Link to="/Page2reservation">
            <button className="bg-[#FED403] text-black font-semibold px-4 py-2 rounded hover:bg-yellow-400">
              Plus d'infos
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageHebergement;
