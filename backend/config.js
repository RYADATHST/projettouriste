
const mongoose=require("mongoose");
require("dotenv").config();
const uri=process.env.MONGO_URI;


const connect_db = async () => {
    try {
      await mongoose.connect(uri);
      console.log("MongoDB connecté !");
    } catch (err) {
      console.error(" Erreur de connexion à MongoDB :", err);
    }
  };
  

module.exports=connect_db;
