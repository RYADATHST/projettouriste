import React from 'react';
import img from './imgcomponent/amazone.jpeg'
import acceuil from '../Acceuil/imgcomponent/gros.jpg';
import cotonou from '../Acceuil/imgcomponent/cotonou1.jpg';
import ouidah from '../Acceuil/imgcomponent/ouidah.jpg';
import parakou from '../Acceuil/imgcomponent/parakou1.jpg';
 import abomey  from '../Acceuil/imgcomponent/abomey.jpg';
 import nati  from '../Acceuil/imgcomponent/natitingou.jpeg';
 import maison from '../Acceuil/imgcomponent/maison2.jpeg';
 import residence from'../Acceuil/imgcomponent/résidence.jpeg';
 import villa from '../Acceuil/imgcomponent/maison.jpg';
 import louer from '../Acceuil/imgcomponent/louer.jpeg';
 import { House } from 'lucide-react'
import { Minus } from 'lucide-react';
import { Handshake } from 'lucide-react';
import { BedDouble } from 'lucide-react';
import { BookImage } from 'lucide-react';
import { Map } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className='relative w-full  '>
            {/*Apropos*/}
        <div className='relative w-full  flex flex-col  flex flex-col'>
          <div className='w-full h-1/3 py-15 px-2 gap-5 flex flex-col justify-center items-center text-center '>
          <h1 className='font-bold text-5xl text-[#FED403]'>A propos</h1>
          <p className='px-60'>Notre plateforme est conçue pour offrir aux voyageurs une expérience touristique complète, simple et authentique. <br />
          Nous connectons les touristes avec des guides locaux passionnés, tout en mettant à leur disposition un catalogue inspirant de destinations
           à visiter et la possibilité de réserver facilement des hébergements.
          </p>
          </div>
          {/* Services */}
<div className='w-full h-2/3 py-5 px-2 gap-15 flex flex-col justify-center items-center'>
  <h1 className='font-bold text-5xl text-[#FED403]'>Services</h1>

  {/* Cards */}
  <div className='grid grid-cols-1 md:grid-cols-5 gap-2'>
    {/* Card 1 */}
    <Link to='/logement' className='bg-white w-60 h-50 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-center items-center cursor-pointer'>
      <House className='w-20 h-20 text-red-700' />
      <Minus size={80} strokeWidth={0.75} className='text-red-700' />
      <h5 className='font-bold text-center'>Réservation d'hébergements</h5>
    </Link>

    
    <Link to='/contact-guide' className='bg-white w-60 h-50 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-center items-center cursor-pointer'>
      <Handshake className='w-20 h-20 text-red-700' />
      <Minus size={80} strokeWidth={0.75} className='text-red-700' />
      <h5 className='font-bold text-center'>Contacter un Guide</h5>
    </Link>

    <Link to='/catalogues' className='bg-white w-60 h-50 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-center items-center cursor-pointer'>
      <BookImage className='w-20 h-20 text-red-700' />
      <Minus size={80} strokeWidth={0.75} className='text-red-700' />
      <h5 className='font-bold text-center'>Consulter Btcatalogue</h5>
    </Link> 

    <Link to='/ajouterhebergements' className='bg-white w-60 h-50 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-center items-center cursor-pointer'>
      <BedDouble className='w-20 h-20 text-red-700' />
      <Minus size={80} strokeWidth={0.75} className='text-red-700' />
      <h5 className='font-bold text-center'>Ajouter d'hébergement</h5>
    </Link>

    <Link to='/guide/info' className='bg-white w-60 h-50 py-6 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col justify-center items-center cursor-pointer'>
      <Map className='w-20 h-20 text-red-700' />
      <Minus size={80} strokeWidth={0.75} className='text-red-700' />
      <h5 className='font-bold text-center'>Vendez vos services</h5>
    </Link>

    
  </div>
</div>


        {/* Explorer*/}
        <div className='relative w-full h-80 ' style={{backgroundImage: `url(${acceuil})`}}>
          <div className='absolute inset-0 bg-green-500/15'></div>
          <div className='relative z-10 p-30 flex items-center justify-center'>
            <h1 className='font-bold text-7xl text-white'>EXPLORER</h1>
          </div>
          <div className='relative z-10 w-full h-10'></div>
        </div>

         {/* VILLE*/}
     

        

<div className='relative w-full h-200 flex flex-col'>
  <div className='w-full h-2/3 flex flex-col'>
    <div className='w-full h-1/3 flex items-center justify-center'>
      <h1 className='font-bold text-5xl text-[#FED403]'>Destinations en vogue</h1>
    </div>
    <div className='flex flex-row h-2/3 px-5 md:px-40 py-6 gap-2 justify-center items-center'>
      {[{ name: 'Cotonou', img: cotonou }, { name: 'Ouidah', img: ouidah }].map(({ name, img }, idx) => (
        <div key={idx} className='group w-1/2 h-full relative rounded-2xl overflow-hidden' style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className='absolute inset-0 bg-black/30 rounded-2xl group-hover:bg-black/60 transition duration-300'></div>
          <div className='relative z-10 flex flex-col items-center justify-end h-full pb-8'>
            <h1 className='text-white font-bold text-4xl md:text-6xl'>{name}</h1>
            <Link
              to={`/catalogues`}
              className='mt-4 px-6 py-2 bg-red-600 text-white rounded-xl opacity-0 group-hover:opacity-100 transition duration-300'
            >
              Explorer
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>

  <div className='w-full h-1/3 flex flex-row px-5 md:px-40 py-6 gap-2'>
    {[{ name: 'Parakou', img: parakou }, { name: 'Abomey', img: abomey }, { name: 'Natitingou', img: nati }].map(({ name, img }, idx) => (
      <div key={idx} className='group w-1/3 h-full relative rounded-2xl overflow-hidden' style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className='absolute inset-0 bg-black/30 rounded-2xl group-hover:bg-black/60 transition duration-300'></div>
        <div className='relative z-10 flex flex-col items-center justify-end h-full pb-8'>
          <h1 className='text-white font-bold text-4xl md:text-6xl'>{name}</h1>
          <Link
            to={`/catalogues`}
            className='mt-4 px-6 py-2 bg-red-600 text-white rounded-xl opacity-0 group-hover:opacity-100 transition duration-300'
          >
            Explorer
          </Link>
        </div>
      </div>
    ))}
  </div>
</div>

  {/*type d'hebergement*/}
         <div className='relative w-full h-110 flex flex-col'>
  <div className='w-full h-[20%] px-8 py-10 flex items-center justify-center text-4xl text-[#FED403]'>
    <h1 className='font-bold'>Rechercher par type d'hébergement</h1>
  </div>

  <div className='w-full h-[80%] flex flex-row items-center justify-center gap-4'>
    {[
      { img: maison, label: "Maison" },
      { img: residence, label: "Résidence" },
      { img: villa, label: "Villa" },
      { img: louer, label: "À louer" },
    ].map(({ img, label }, idx) => (
      <div key={idx} className='flex flex-col items-center cursor-pointer'>
        <div
          className='w-70 h-40 rounded-2xl'
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <h1 className='text-black font-semibold text-xl mt-2'>{label}</h1>
      </div>
    ))}
  </div>
</div>

      
       {/*Réservation les plus populaire*/}
        </div>
        </div>
    );
};

export default About;