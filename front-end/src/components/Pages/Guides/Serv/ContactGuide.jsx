import React from 'react';
import Footer from '../../../Footer';

const ContactGuide = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          Contacter un Guide Touristique
        </h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Votre nom"
            className="w-full border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Votre email"
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Nom du guide à contacter"
            className="w-full border p-2 rounded"
          />
          <textarea
            placeholder="Votre message"
            className="w-full border p-2 rounded h-32 resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
          >
            Envoyer le message
          </button>
        </form>
      </div>
     
    </div>
  );
};

export default ContactGuide;
