const proprietaire= require("../models/Proprietaire");
const bcrypt=require('bcryptjs');

//créer un propriétaire
exports.create= async (req,res)=>{
    try{
       const prop= await proprietaire.create(req.body);
       res.status(201).json(prop);

    }catch(error){
       res.status(500).json({message: error.message});
    }
};

// login du proprietaire

exports.login= async(req,res)=>{
    try {
        const { email,motdepasse } = req.body;   
        const user = await proprietaire.findOne({ email }).select('+motdepasse');
    
        if (!user) {
          return res.status(404).json({ message: "Utilisateur non trouvé" });
        }
        const ismatch= await bcrypt.compare(motdepasse, user.motdepasse); 
        if (!ismatch) {
            return res.status(400).json({ message: 'Mot de passe incorrect' });
          }
      
          res.status(200).json({ message: 'Connexion réussie', user });
        } catch (error) {
          res.status(500).json({ message: error.message });
        }
       
       
};


// // trouver un propriétaire
// exports.getOne= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // trouver tout les propriétaires
// exports.get= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // mettre à jour un propriétaire


// exports.get= async (req,res)=>{
//     try{

//     }catch(error){

//     }
// };

// // delete un propriétaire

 exports.delete= async (req,res)=>{
     try{ const{id}=req.params
        const pr= await proprietaire.findByIdAndDelete(id);
        if(!pr){
            return res.status(400).json({message:"User not found"});  
        }
        res.status(200).json({message: "Delete successfully"});

     }catch(error){ res.status(200).json({message: error.message});

     }
 };


