import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import image1 from '../Acceuil/imgcomponent/cotonou.jpg';
import image2 from '../Acceuil/imgcomponent/Ouidah.jpg';
import image3 from '../Acceuil/imgcomponent/natitingou.jpeg';
import image4 from '../Acceuil/imgcomponent/fid.jpeg';
import image5 from '../Acceuil/imgcomponent/musee.jpeg';
import image6 from '../Acceuil/imgcomponent/Parc.jpeg';
import acceuil from '../Acceuil/imgcomponent/gros.jpg';
import Partieun from '../../Partieun';
import Footer from '../../Footer';

const lieux = [
  {
    id: 1,
    nom: 'Cotonou',
    description: 'Le mur labyrynthe".',
    localisation: 'Cotonou,Benin',
    image: image1
  },
  {
    id: 2,
    nom: 'La Porte du Non-Retour',
    description: 'Un mémorial symbolique de la traite négrière.',
    localisation: 'Ouidah',
    image: image2
  },
  {
    id: 3,
    nom: 'Paysages de Natitingou',
    description: 'Montagnes, cascades et villages traditionnels.',
    localisation: 'Natitingou',
    image: image3
  },
  {
    id: 4,
    nom: 'Musée d’Abomey',
    description: 'Un musée retraçant l’histoire du royaume du Dahomey.',
    localisation: 'Abomey',
    image: image4
  },
  {
    id: 5,
    nom: 'Fidjrossè plage',
    description: 'Plage populaire et animée à Cotonou.',
    localisation: 'Cotonou',
    image: image5
  },
  {
    id: 6,
    nom: 'Parc W',
    description: 'Réserve naturelle avec faune variée.',
    localisation: 'Nord Bénin',
    image: image6
  },
];

const Catalogue = () => {
  const [termeRecherche, setTermeRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(1);
  const lieuxParPage = 6;

  const lieuxFiltres = lieux.filter((lieu) =>
    lieu.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  const totalPages = Math.ceil(lieuxFiltres.length / lieuxParPage);
  const indexDepart = (page - 1) * lieuxParPage;
  const lieuxPage = lieuxFiltres.slice(indexDepart, indexDepart + lieuxParPage);

  const suivant = () => setPage((prev) => Math.min(prev + 1, totalPages));
  const precedent = () => setPage((prev) => Math.max(prev - 1, 1));

  return (
    <div className="w-full bg-gray-50">
         
      <div className=" relative bg-cover bg-center h-150 w-full shadow-2xl flex flex-col"
      style={{ backgroundImage: `url(${acceuil})`}}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
      
      {/* Texte */}
      <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2 ">
        <h1 className="text-4xl md:text-7xl  font-bold">Catalogues</h1>
        <p className="mt-4 font-bold text-lg md:text-md px-7 ">Visitez des lieux Pitoresque.</p>
       
      </div> 
      </div>

      {/* Barre de recherche avec bouton */}
      <div className="flex justify-center py-8 px-4">
        <div className="flex items-center w-full max-w-md space-x-2">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Rechercher un lieu..."
              value={termeRecherche}
              onChange={(e) => setTermeRecherche(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-full shadow-sm focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          </div>
          <button
            onClick={() => {
              setRecherche(termeRecherche);
              setPage(1);
            }}
            className="bg-red-700 text-white px-4 py-2 rounded"
          >
            Rechercher
          </button>
        </div>
      </div>

      {/* Titre */}
      <div className="px-10 py-4">
        <h2 className="text-3xl font-bold text-center mb-8">Endroits à visiter au Bénin</h2>

        {/* Cartes de lieux */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {lieuxPage.length > 0 ? (
            lieuxPage.map((lieu) => (
              <div
                key={lieu.id}
                className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-200 hover:scale-95 cursor-pointer"
              >
                <img src={lieu.image} alt={lieu.nom} className="w-full h-56 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{lieu.nom}</h3>
                  <p className="text-gray-700 mb-3">{lieu.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <MapPin className="mr-2" size={16} />
                    {lieu.localisation}
                  </div>
                  <button className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300">
                    En savoir plus
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-3 text-center text-gray-500">Aucun lieu trouvé.</p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-10 space-x-4">
          <button
            onClick={precedent}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="px-4 py-2 text-gray-700">
            Page {page} / {totalPages}
          </span>
          <button
            onClick={suivant}
            disabled={page === totalPages}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Catalogue;
