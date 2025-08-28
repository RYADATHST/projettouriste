
const hébergement = require("../models/hébergement");

exports.create = async (req, res) => {
  try {
    // Assurez que req.files est défini et contient des fichiers
    if (!req.files) {
      return res.status(400).json({ message: 'Aucune photo n\'a été envoyée.' });
    }

    // Utiliser /upload/ pour récupérer les photos du dossier
    const photoPaths = req.files.map(file => `/upload/${file.filename}`);
    
    // Créer l'hébergement avec les informations de l'instance
    const hb = await hébergement.create({
      ...req.body,
      photos: photoPaths // Associer les photos dans la base de données
    });

    res.status(201).json(hb);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Hébergement = require("../models/hébergement");

// Récupérer tous les hébergements
exports.getAll = async (req, res) => {
  try {
    const hebergements = await Hébergement.find();
    res.status(200).json(hebergements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// la meme addresses

const Hébergement = require("../models/hébergement");

// Récupérer les hébergements par adresse
exports.getByAdresse = async (req, res) => {
  const { addresse } = req.params;  // Récupérer l'adresse depuis l'URL

  try {
    const hebergements = await Hébergement.find({ addresse: addresse });
    if (hebergements.length === 0) {
      return res.status(404).json({ message: 'Aucun hébergement trouvé pour cette adresse.' });
    }
    res.status(200).json(hebergements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


        


// // trouver un hébergement
// exports.getOne= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // trouver tout les hébergements
// exports.get= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // mettre à jour un hébergement


// exports.get= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // delete un hébergement

// exports.delete= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };


