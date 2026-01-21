const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')
const User=require('../models/User')

exports.register=async(req,res)=>
{
    const {name,email,password}=req.body
    //checks if the the email already exist
    const existingUser=await User.findOne({email})
    if(existingUser)
    {
        res.status(400).json({message: "User email already exist"})
    }
    const hashedPassword= await bcrypt.hash(password,10)
    const user=await User.create({
        name,
        email,
        password:hashedPassword
    })
    res.status(201).json({message:"user created successfully"});
}

exports.login=async(req,res)=>
{
    try{
        const{email,password}=req.body
        const existingUser=await User.findOne({email})
        if(!existingUser)
        {
           return res.status(400).send({message:"email not registered"});
        }
        const ispasMatch= await bcrypt.compare(password,existingUser.password)
        if(!ispasMatch)
        {
            res.status(400).send("Invalid password");
        }
        const token=jwt.sign(
            {id:existingUser.id},
            process.env.JWT_SECRET,
            //the jwt token expires in 1 day
            {expiresIn:"1d"}
        )
        //res.status(200).send("Login in successfully");
        res.json({token})
    
    } catch(err)
    {
        res.status(500).send(err);
    }
}
