const mongoose= require('mongoose');
const bcrypt= require('bcryptjs');
const schema= mongoose.Schema({
    
    nom:{
        type:String,
        required: true
    },

    prénom:{
        type:String,
        required: true
    },
     email:{
        type:String,
        required: true ,
        unique: true
     },

     motdepasse:{
        type:String,
        required: true,
        minlength:8,
        maxlength: 128,
        match: /^(?=.*[A-Z])(?=.*\d)/,
        select:false

     },

     téléphone:{
       type: String,
       required: true,
       minlength:10,
       maxlength: 15,
       match:/^\+?[1-9]\d{1,14}$/,
       unique: true

     },

     date_inscription:{
       type:Date,
       required: false,
       default: Date.now
     },

     photo_profil:{
        type:String,
        required: false,
        default:''}
      
});

 schema.pre('save', async function (next){
  if (this.isModified ('motdepasse')) {
    this.motdepasse= await bcrypt.hash(this.motdepasse, 8);
  } 
  next();
   
 });

const prop= mongoose.model("proprietaire", schema);
module.exports=prop;