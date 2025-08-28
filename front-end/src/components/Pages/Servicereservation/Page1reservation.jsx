import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../../Footer';
import acceuil from '../Acceuil/imgcomponent/log2.jpg';
import img1 from '../Acceuil/imgcomponent/image1.jpg';
import img2 from './image2.jpg';
import img3 from '../Acceuil/imgcomponent/log2.jpg';

const Page1reservation = () => {
  const [reservationFaite, setReservationFaite] = useState(false);

  const handleReservation = () => {
    setReservationFaite(true);
  };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    startDate: "",
    endDate: "",
    time: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Réservation :", formData);
    alert("Réservation envoyée !");
  };

  return (
    <div>
      {/* Image de couverture */}
      <div
        className="relative bg-cover bg-center h-150 w-full shadow-2xl flex flex-col"
        style={{ backgroundImage: `url(${acceuil})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
        <div className="relative text-white px-8 pt-60 text-center justify-center items-center gap-2 flex flex-col w-full h-1/2">
          <h1 className="text-4xl md:text-6xl md:px-50 py-10 font-bold">
            Des hébergements confortables pour tous les goûts et budgets
          </h1>
        </div>
      </div>

      {/* Formulaire de réservation */}
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Réservation
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nom complet
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Votre email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date de début du séjour
              </label>
              <input
                type="date"
                name="startDate"
                required
                value={formData.startDate}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date de fin du séjour
              </label>
              <input
                type="date"
                name="endDate"
                required
                value={formData.endDate}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Heure d'arrivée
              </label>
              <input
                type="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nombre de personnes
              </label>
              <input
                type="number"
                name="guests"
                min="1"
                max="20"
                required
                value={formData.guests}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-xl px-4 py-2"
              />
            </div>

             <div className="text-center">
      <button
        onClick={handleReservation}
        className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
      >
        Réserver
      </button>

      {reservationFaite && (
        <p className="mt-4 text-green-600 font-semibold">Réservation effectuée !</p>
      )}
    </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Page1reservation;
