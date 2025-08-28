
const mongoose = require('mongoose');

const reservationSchema = mongoose.Schema({
    // Référence à l'hébergement réservé
    hebergement: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'hebergement',  // Référence au modèle Hebergement
        required: true
    },

    // Référence au propriétaire de l'hébergement
    proprietaire: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Propriétaire',  // Référence au modèle Propriétaire
        required: true
    },

    // Référence au client qui a effectué la réservation (touriste)
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',  // Référence au modèle User (touriste)
        required: true
    },

    // Date de début de la réservation
    date_debut: {
        type: Date,
        required: true
    },

    // Date de fin de la réservation
    date_fin: {
        type: Date,
        required: true
    },

    // Nombre de personnes (peut être utile pour définir la capacité de l'hébergement)
    nombre_personnes: {
        type: Number,
        required: true,
        min: 1
    },

    // Statut de la réservation : en attente, confirmée, annulée
    statut: {
        type: String,
        enum: ['En attente', 'Confirmée', 'Annulée'],
        default: 'En attente'
    },

    // Date de création de la réservation
    date_creation: {
        type: Date,
        default: Date.now
    },

    // Montant total de la réservation (calculé en fonction de la durée et du prix par nuit)
    montant_total: {
        type: Number,
        required: true
    }
});

const reservation = mongoose.model('reservation', reservationSchema);

module.exports = reservation;
