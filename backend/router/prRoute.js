const express= require('express');
const router= express.Router();
const pr= require("../controller/prcontroller");

router.post("/",pr.create);

router.get("/", pr.login);


router.delete("/:id", pr.delete);

module.exports=router;


// // trouver une réservation

// router.get("/:id",pr.getOne);


// // trouver toute les réservations


// router.get("/:id",pr.get);

// // mettre à jour une réservation 

// router.put("/:id",pr.update);



 