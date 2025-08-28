import React from 'react';
import { useNavigate } from 'react-router-dom';
import acceuil from '../Acceuil/imgcomponent/log2.jpg';
import img1 from '../Acceuil/imgcomponent/image1.jpg';
import img2 from './image2.jpg';
import img3 from '../Acceuil/imgcomponent/log2.jpg';
import { Link } from 'react-router-dom';
import Footer from '../../Footer';


const Page2reservation = () => {
  const navigate = useNavigate();
  const images = [img1, img2, img3];
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleReservation = () => {
    navigate('/reservation');
  };

  return (
    <div>
      {/* Bannière */}
      <div
        className="relative bg-cover bg-center h-150 w-full shadow-2xl flex flex-col"
        style={{ backgroundImage: `url(${acceuil})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>

        <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2">
          <h1 className="text-4xl md:text-7xl font-bold">Découvrez le Bénin autrement</h1>
          <p className="mt-4 font-bold text-lg md:text-md px-7">
            Réservez facilement votre résidence et trouvez un guide local passionné pour explorer les merveilles du Bénin.
          </p>
        </div>
      </div>

      {/* Détails de l'hébergement */}
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">Détails de l'hébergement</h1>

        {/* Carrousel */}
        <div className="relative w-full h-80 overflow-hidden rounded-2xl shadow-lg mb-6">
          <img src={images[currentIndex]} alt="slide" className="w-full h-full object-cover transition duration-300" />
          <button
            onClick={prevImage}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full hover:bg-opacity-100"
          >
            ‹
          </button>
          <button
            onClick={nextImage}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full hover:bg-opacity-100"
          >
            ›
          </button>
        </div>

        {/* Description */}
        <div className="mb-6 text-gray-700">
          <p className="mb-2"><strong>Nom :</strong> Résidence Le Confort</p>
          <p className="mb-2"><strong>Lieu :</strong> Cotonou, Bénin</p>
          <p className="mb-2"><strong>Description :</strong> Une résidence spacieuse et lumineuse avec toutes les commodités nécessaires pour un séjour agréable. Idéal pour les familles ou les voyageurs d'affaires.</p>
          <p className="mb-2"><strong>Prix :</strong> 45€ / nuit</p>
        </div>

        {/* Bouton réserver */}
        <div className="text-center">
  <Link to="/Page1reservation">
    <button className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition">
      Réserver
    </button>
  </Link>
</div>

      </div>
      <Footer />
    </div>
  );
};

export default Page2reservation;
