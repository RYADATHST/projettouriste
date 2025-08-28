import React from 'react';
import { Link } from 'react-router-dom';

const GuideInfo = () => {
  return (
    <div className="min-h-screen bg-white p-8 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-6 text-blue-700">Devenez Guide Partenaire</h1>

      <p className="max-w-2xl text-gray-700 mb-4">
        Vous êtes un guide touristique passionné par votre région ? Rejoignez notre plateforme
        pour proposer vos services aux visiteurs en quête d’expériences authentiques.
      </p>

      <ul className="text-left text-gray-600 mb-6 max-w-xl space-y-2">
        <li>✅ Créez votre profil gratuitement</li>
        <li>✅ Présentez vos services, vos langues parlées et votre zone d’activité</li>
        <li>✅ Attirez plus de clients grâce à notre visibilité en ligne</li>
        <li>✅ Fixez vos propres tarifs et disponibilités</li>
      </ul>

      <Link
        to="/guide/signup"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        S'inscrire maintenant
      </Link>
    </div>
  );
};

export default GuideInfo;
