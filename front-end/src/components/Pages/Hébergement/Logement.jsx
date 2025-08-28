import React, { useState } from 'react';
import Barre from '../Acceuil/Barre';
import acceuil from '../Acceuil/imgcomponent/image4.jpg';
import acceuil1 from '../Acceuil/imgcomponent/log2.jpg';
import acceuil2 from '../Acceuil/imgcomponent/log3.jpg';
import acceuil3 from '../Acceuil/imgcomponent/log4.jpg';
import acceuil4 from '../Acceuil/imgcomponent/image4.jpg';

import PageHebergement from './PageHebergement';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Footer from '../../Footer';

const hebergements = [
  {
    id: 1,
    nom: 'Villa Baobab',
    description: 'Charmante villa en plein cœur de Cotonou.',
    chambres: 3,
    prix: '45 000 FCFA',
    image: acceuil1
  },
  {
    id: 2,
    nom: 'Maison Palmier',
    description: 'Maison avec jardin et cuisine équipée.',
    chambres: 2,
    prix: '35 000 FCFA',
    image: acceuil2
  },
  {
    id: 3,
    nom: 'Résidence Lagune',
    description: 'Résidence moderne avec vue sur la lagune.',
    chambres: 4,
    prix: '60 000 FCFA',
    image: acceuil3
  },
  {
    id: 4,
    nom: 'Appartement Zen',
    description: 'Appartement calme près du centre-ville.',
    chambres: 1,
    prix: '25 000 FCFA',
    image: acceuil4
  }
];

const Logement = () => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 3;

  const start = page * itemsPerPage;
  const end = start + itemsPerPage;
  const pageItems = hebergements.slice(start, end);

  const canGoNext = end < hebergements.length;
  const canGoPrev = page > 0;

  return (
    <div className="w-full ">
      {/* Bandeau principal */}
      <div className="relative bg-cover bg-center h-150 w-full shadow-2xl flex flex-col"
           style={{ backgroundImage: `url(${acceuil})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
        <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2 ">
          <h1 className="text-4xl md:text-7xl font-bold">Découvrez le Bénin autrement</h1>
          <p className="mt-4 font-bold text-lg md:text-md px-7 ">
            Réservez facilement votre résidence et trouvez un guide local passionné pour explorer les merveilles du Bénin.
          </p>
        </div>
      </div>

      {/* Titre + Barre */}
      <div className='flex flex-col gap-3 pt-10 md:pl-51'>
        <h1 className='text-3xl'>Nos hébergements</h1>
        <div className='border-2 border-black w-[50%]'></div>
      </div>

      <div className='flex items-center justify-center pt-10'>
        <Barre />
      </div>

      {/* Liste hébergements paginée */}
      <div className="pt-10 md:px-50 md:w-[100%]">
        {pageItems.map(h => <PageHebergement key={h.id} hebergement={h} />)}
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          onClick={() => setPage(page - 1)}
          disabled={!canGoPrev}
          className={`flex items-center gap-1 px-4 py-2 rounded ${canGoPrev ? 'bg-red-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          <ChevronLeft /> Précédent
        </button>
        <button
          onClick={() => setPage(page + 1)}
          disabled={!canGoNext}
          className={`flex items-center gap-1 px-4 py-2 rounded ${canGoNext ? 'bg-red-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          Suivant <ChevronRight />
        </button>
      </div>
      <div className='w-full h-[100px]'></div>
     <Footer />
    </div>
  );
};

export default Logement;
