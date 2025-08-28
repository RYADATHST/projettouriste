import React, { useState } from 'react';
import { AlignJustify, ChevronDown, User } from 'lucide-react';
import log from '../img/log.png';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
    <div className='relative'>
      <div className='bg-[#018B4F] text-black fixed top-0 left-0 w-full h-16 shadow-md z-50'>
        <div className='flex px-4 py-3 justify-between items-center'>

          {/* LOGO */}
          <div>
            <img src={log} alt="logo" className='w-30 pb-1' />
          </div>

          {/* Menu */}
          <div className='py-2'>
            <AlignJustify className='md:hidden text-white' />
            <ul className='flex hidden md:flex gap-4 items-center'>

              <li>
                <Link to="/" className="font-bold text-white rounded-xl hover:text-[#FED403] px-4 py-2">
                  Accueil
                </Link>
              </li>

              <li>
                <Link to="/a-propos" className="font-bold text-white hover:text-[#FED403] px-4 py-2 rounded">
                  À propos
                </Link>
              </li>

          {/* Services avec sous-menu au clic */}
<li className="relative">
  <div className="flex items-center gap-2">
    <span className="font-bold text-white hover:text-[#FED403] px-4 py-2 cursor-default">
      Services
    </span>
    <ChevronDown
  className={`text-white cursor-pointer transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
  size={16}
  onClick={() => setIsServicesOpen(!isServicesOpen)}
/>


  </div>

  {isServicesOpen && (
    <ul className="absolute top-full left-0 bg-white mt-2 rounded shadow-lg w-52 z-20">
      <li>
        <Link to="/logement" className="block px-4 py-2 hover:bg-black hover:text-white text-black">
          Réserver un hébergement
        </Link>
      </li>
      <li>
        <Link to="/reservation-guide" className="block px-4 py-2 hover:bg-black hover:text-white text-black">
          Réserver un guide
        </Link>
      </li>
      <li>
        <Link to="/catalogues" className="block px-4 py-2 hover:bg-black hover:text-white text-black">
          Consulter Catalogues
        </Link>
      </li>
      <li>
        <Link to="/ajouter-hebergement" className="block px-4 py-2 hover:bg-black hover:text-white text-black">
          Ajouter vos hébergements
        </Link>
      </li>
      <li>
        <Link to="/vendre-services" className="block px-4 py-2 hover:bg-black hover:text-white text-black">
          Vendez vos services
        </Link>
      </li>
    </ul>
  )}
</li>


              <li>
                <Link to="/logement" className="font-bold text-white hover:text-[#FED403] px-4 py-2 rounded">
                  Hébergements
                </Link>
              </li>

              <li>
                <Link to="/catalogues" className="font-bold text-white hover:text-[#FED403] px-4 py-2 rounded">
                  Catalogues
                </Link>
              </li>

              {/* Icône de connexion avec sous-menu au clic */}
              <li className="relative">
                <div className="flex items-center gap-2">
                  {/* Icône User dans un cercle */}
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <User className="text-[#018B4F]" />
                  </div>

                  {/* Chevron qui déclenche le sous-menu */}
                  <ChevronDown
  className={`text-white cursor-pointer transition-transform duration-300 ${isAccountOpen ? 'rotate-180' : ''}`}
  size={16}
  onClick={() => setIsAccountOpen(!isAccountOpen)}
/>

                </div>

                {isAccountOpen && (
                  <ul className="absolute top-full right-0 bg-white mt-2 rounded shadow-lg w-48 z-20 text-black">
                    <li>
                      <Link to="/inscription" className="block px-4 py-2 hover:bg-black hover:text-white">
                        Créer un compte
                      </Link>
                    </li>
                    <li>
                      <Link to="/connexion" className="block px-4 py-2 hover:bg-black hover:text-white">
                        Se connecter
                      </Link>
                    </li>
                  </ul>
                )}
              </li>

            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;
