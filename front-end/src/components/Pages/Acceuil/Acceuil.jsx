import React from 'react';
import Acceuilsect from './Acceuilsect';
import About from './About';
import Hébergement from './Hébergement';
import Contact from './Contact';
import Footer from '../../Footer';
import Barre from './Barre';
const Acceuil = () => {
    return (
        <div>
          <Acceuilsect/> 
           <About />
           <Hébergement />
           <Contact />
           <Footer />
           
        </div>
    );
};

export default Acceuil;