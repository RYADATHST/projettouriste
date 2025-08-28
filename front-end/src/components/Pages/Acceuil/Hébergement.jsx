import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import image1 from './imgcomponent/image1.jpg';
import image2 from './imgcomponent/image2.jpg';
import image3 from './imgcomponent/image3.jpg';
import image4 from './imgcomponent/image4.jpg';
import image5 from './imgcomponent/image5.jpg';
import image6 from './imgcomponent/image6.jpg';
import image7 from './imgcomponent/image7.jpg';



const Hébergement = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const scrollAmount = 260 + 16; // largeur de la card + espacement (gap)
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const houses = [
    { 
      title: "Maison de vacances", 
      image: image1,  // Image locale
      address: "12 rue des vacances, Paris",
      price: "120€/nuit",
      reviews: 125
    },
    { 
      title: "Chambre d’hôtes", 
      image: image2,  // Image locale
      address: "45 rue des champs, Lyon",
      price: "75€/nuit",
      reviews: 50
    },
    { 
      title: "Cabane", 
      image: image3, 
      address: "Montagne des bois, Alpes",
      price: "150€/nuit",
      reviews: 20
    },
    { 
      title: "Villa", 
      image: image4, 
      address: "7 avenue des palmiers, Nice",
      price: "250€/nuit",
      reviews: 80
    },
    { 
        title: "Villa", 
        image: image5, 
        address: "7 avenue des palmiers, Nice",
        price: "250€/nuit",
        reviews: 80
      },
      { 
        title: "Villa", 
        image: image6, 
        address: "7 avenue des palmiers, Nice",
        price: "250€/nuit",
        reviews: 80
      },

  ];

  return (
    <div className="w-full flex justify-center">
      {/* Conteneur fixe */}
      <div className="relative w-full max-w-[1120px]">
        {/* Flèche gauche */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full hover:bg-gray-100"
        >
          <ChevronLeft />
        </button>

        {/* Zone de scroll */}
        <div
          ref={scrollRef}
          className="overflow-x-auto scroll-smooth no-scrollbar px-6"
          style={{ scrollSnapType: "x mandatory" }}
        >
          <div className="flex gap-4 w-fit cursor-pointer">
            {houses.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[260px] bg-white rounded-xl shadow text-center p-6 hover:shadow-lg transition scroll-snap-align-start"
              >
                {/* Image de l'hébergement */}
                <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-lg mb-3" />
                
                {/* Nom de l'hébergement */}
                <h1 className="text-xl font-semibold mb-2">{item.title}</h1>
                
                {/* Adresse */}
                <h3 className="text-sm text-gray-600 mb-4">{item.address}</h3>

                {/* Prix et Avis */}
                <div className="flex justify-between items-center text-sm text-gray-700">
                  <p className="font-semibold">{item.price}</p>
                  <div className="flex items-center gap-1">
                    <Star size={16} color="gold" />
                    <p>{item.reviews} avis</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-30"></div>
        {/* Flèche droite */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full hover:bg-gray-100">
          <ChevronRight />
        </button>
      </div>
     
    </div>
  );
};

export default Hébergement;
