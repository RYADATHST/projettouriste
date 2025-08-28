
const User= require('../models/userModel');

exports.create = async (req,res)=>{
    try {
       const user= await User.create(req.body);
       res.status(201).json(user);

    } catch(error) {
        res.status(500).json({message:error.message});

    }
}

exports.get= async (req,res)=>{
    try{
        const user= await User.find({});
        res.status(200).json(user);
    }catch(error){
        res.status(400).json({message:error.message});  
    }
    
};

exports.getOne= async (req,res)=>{
    try{
        const {id}=req.params;
        const user= await User.findById(id);
        res.status(200).json(user);
    }catch(error){
        res.status(400).json({message:error.message});  
    }
    
};

exports.update= async (req,res)=>{
    try{
        const {id}=req.params;
        const user= await User.findByIdAndUpdate(id,req.body, {new:true});
    if(!user){
        return res.status(400).json({message:"User not found"});  
    }
    res.status(200).json(user);
    }catch(error){
        res.status(400).json({message:error.message});  
    }
};

exports.delete= async (req,res)=>{
    try{
        const {id}=req.params;
        const user= await User.findByIdAndDelete(id);
    if(!user){
        return res.status(400).json({message:"User not found"});  
    }
    res.status(200).json({message:"user deleted sucessfuly"});
    }catch(error){
        res.status(400).json({message:error.message});  
    }
};