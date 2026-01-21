const Task=require('../models/Task')
exports.createTask=async(req,res)=>
{
   try{
    //const{title,description, Status,user}=req.body
    //or
    const title=req.body.title
    const description=req.body.description
    const Status=req.body.Status||"pending"
    const user=req.body.id

   const task=await Task.create({
    title,
    description,
    Status,
    user
    
})
    //or
    // const task=await Task.create({
    //  title=req.body.title,
    // description=req.body.description,
    //  Status=req.body.Status||"pending",
    // user=req.body.id
    // })

res.status(201).send({message:"Task is created successfully"})

   }
   catch(err){

   } 
    
}