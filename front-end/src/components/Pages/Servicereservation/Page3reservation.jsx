import React from 'react';
import acceuil from '../img/gros.jpg';
import Footer from '../../Footer';

const Page3reservation = () => {
    return (
        <div className='W-full'>
           <div className=" relative bg-cover bg-center h-150 w-full shadow-2xl flex flex-col"
           style={{ backgroundImage: `url(${acceuil})`}}>
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
           
           {/* Texte */}
           <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2 ">
             <h1 className="text-4xl md:text-7xl  font-bold">Découvrez le Bénin autrement</h1>
             <p className="mt-4 font-bold text-lg md:text-md px-7 ">Réservez facilement votre résidence et trouvez un guide local 
             passionné pour explorer les merveilles du Bénin.</p>
            
           </div> 
           </div> 
           <Footer/>
        </div>
    );
};

export default Page3reservation;