const express= require('express');
const router= express.Router();
const hbrgt= require("../controller/hbrgcontroller");
const upload = require('../middlewares/upload');

// //créer un hébergement

 router.post("/", upload.array('photos', 5),hbrgt.create);

// // trouver tout  hébergement
 router.get("/",hbrgt.getAll);


// // trouver tout les  hébergements


// router.get("/:id",hbrgt.get);

// // mettre à jour un  hébergement

// router.put("/:id",hbrgt.update);



// // delete un  hébergement

// router.delete("/:id", hbrgt.delete);


module.exports=router;