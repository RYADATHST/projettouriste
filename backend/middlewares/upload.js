
    const multer = require('multer');
const path = require('path');

// Configurer le stockage des fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './upload'); // Assurez-vous que le dossier upload existe
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Ajouter un timestamp pour éviter les conflits
  }
});

// Filtre pour autoriser seulement les images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true); // Accepter uniquement les images
  } else {
    cb(new Error('Only image files are allowed!'), false); // Rejeter les autres fichiers
  }
};

// Initialisation de Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // Limiter la taille des fichiers à 10 Mo
});

module.exports = upload;


