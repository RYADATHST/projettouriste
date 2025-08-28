const express= require ("express");
const router= express.Router();
const userCtrl=require('../controller/usercontroller');
 

router.post("/", userCtrl.create);
router.get("/", userCtrl.get);
router.get("/:id", userCtrl.getOne);
 router.put("/:id", userCtrl.update);
router.delete("/:id", userCtrl.delete);





module.exports=router;