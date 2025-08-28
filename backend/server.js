const express=require("express");
const app= express();
const port=5000;
require("dotenv").config();
const path = require('path');
const cors = require('cors');
app.use(cors());



// POUR UTILISER LE JSON
app.use(express.json());

//  IMPORTATION DES PROPRIETAIRES
const prroute=require('./router/prRoute.js');

//  IMPORTATION DES TOURISTES
 const useroute=require('./router/userRoute');

 
 //  IMPORTATION DES hebergements
const hbrgtroute=require('./router/hbrgRoute.js');

//LIEN CONNECTION AVEC CONFIG.JS
const connect_db=require('./config.js');
connect_db();


//ROUTE POUR LES TOURISTES
app.use("/api/user",useroute);

//ROUTE POUR LES PROPRIETAIRES
app.use("/api/proprietaire/",prroute);

//ROUTE POUR LES HEBERGEMENTS
 app.use("/api/hebergement/",hbrgtroute);

 
app.use('/upload', express.static(path.join(__dirname, 'upload')));



app.listen(port,()=>{
    console.log("Votre serveur est actif");
});



 //  IMPORTATION DES RESERVATIONS
 // const rservtroute=require('./router/rservRoute');



// //ROUTE POUR LES RESERVATIONS
// app.use("api/reservation/",rservtroute);

 




