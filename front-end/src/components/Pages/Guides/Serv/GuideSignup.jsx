import React from 'react';
import { Link } from 'react-router-dom';

const GuideSignup = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">Inscription Guide Touristique</h1>

      <form className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Nom & Prénom"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        <input
          type="tel"
          placeholder="Téléphone"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Zone desservie"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Langues parlées"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Description du service"
          className="w-full p-2 border rounded"
        />
        <input
          type="file"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Tarifs (ex: 20€/heure)"
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          S'inscrire
        </button>
      </form>

      <Link
        to="/guide/signup"
        className="mt-4 text-blue-500 hover:underline"
      >
        En savoir plus
      </Link>
    </div>
  );
};

export default GuideSignup;
