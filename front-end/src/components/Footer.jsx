import React from 'react';

const Footer = () => {
  return (
    <footer className="py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-[#FED403]">&copy; {new Date().getFullYear()} MonSite. Tous droits réservés.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="text-black hover:text-[#FED403] transition-colors duration-300">Accueil</a>
          <a href="#" className="text-black hover:text-[#FED403] transition-colors duration-300">À propos</a>
          <a href="#" className="text-black hover:text-[#FED403] transition-colors duration-300">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
