const mongoose= require('mongoose');
const schema= mongoose.Schema({
    
    nom:{
      type:String,
      required: true

    },
    type:{
        type:String,
        required: true
    },
    description:{
        type:String,
      required: true
    },
    nchambre:{
        type:Number,
        required: true
    },
    ndouches:{
        type:Number,
        required: true
    },
    addresse:{
        type:String,
        required: true
    },
   
    prixparnuit:{
        type:Number,
        required: true
    },

    disponibilit:{
        type:Boolean,
        required: true
    },
  
    photos:{
        type: [String],
        required: false
       
    }

});

const hebgmt= mongoose.model("hébergement",schema);
module.exports=hebgmt;