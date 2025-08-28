// GuidesList.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import acceuil from './gros.jpg'
import Footer from '../../Footer';
import un from './un.jpg';
import deux from './un.jpg';
import trois from './un.jpg';
import quatre from './un.jpg';
import cinq from './un.jpg';
import six from './un.jpg';
const guides = [
  {
    id: 1,
    nom: 'Jean Kossi',
    ville: 'Cotonou',
    langues: ['Français', 'Anglais'],
    experience: '5 ans',
    photo: un,
  },
  {
    id: 2,
    nom: 'Amina Bello',
    ville: 'Porto-Novo',
    langues: ['Français'],
    experience: '3 ans',
    photo: deux,
  },

  {
    id: 3,
    nom: 'Amina Bello',
    ville: 'Porto-Novo',
    langues: ['Français'],
    experience: '3 ans',
    photo: trois,
  },
  {
    id: 4,
    nom: 'Amina Bello',
    ville: 'Porto-Novo',
    langues: ['Français'],
    experience: '3 ans',
    photo: quatre,
  },
  {
    id: 5,
    nom: 'Amina Bello',
    ville: 'Porto-Novo',
    langues: ['Français'],
    experience: '3 ans',
    photo: six,
  },
  {
    id: 6,
    nom: 'Amina Bello',
    ville: 'Porto-Novo',
    langues: ['Français'],
    experience: '3 ans',
    photo: cinq,
  },

  
  // Ajout d'autres guides ici
];

const Guide = () => {
  const navigate = useNavigate();

  return (
      
   <div className='w-full'>
     <div className=" relative bg-cover bg-center h-100 w-full shadow-2xl flex flex-col"
      style={{ backgroundImage: `url(${acceuil})`,backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
      
      {/* Texte */}
      <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2 ">
        <h1 className="text-4xl md:text-7xl  font-bold">Guides</h1>
        <p className="mt-4 font-bold text-lg md:text-md px-7 ">Optez pour le guide de votre choix.</p>
       
      </div> 
      </div>
     <div className="px-40 py-10">
     
      <h1 className="text-3xl font-bold mb-6">Nos Guides Locaux</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map(guide => (
          <div
            key={guide.id}
            className="border p-4 rounded-md shadow hover:shadow-lg transition"
            onClick={() => navigate(`/guides/${guide.id}`)}
          >
            <img src={guide.photo} alt={guide.nom} className="w-full h-48 object-cover rounded" />
            <h2 className="text-xl font-semibold mt-2">{guide.nom}</h2>
            <p>Ville : {guide.ville}</p>
            <p>Langues : {guide.langues.join(', ')}</p>
            <p>Expérience : {guide.experience}</p>
          </div>
        ))}
      </div>
    </div>
    <Footer />
   </div>
  );
};

export default Guide;
