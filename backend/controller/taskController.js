const Task=require('../models/Task')
exports.createTask=async(req,res)=>
{
   try{
    //const{title,description, Status,user}=req.body
    //or
    const title=req.body.title
    const description=req.body.description
    const Status=req.body.Status||"pending"
    const user=req.user.id
     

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
exports.readTask = async (req, res) => {
   try {
      const tasks = await Task.find({ user: req.user.id })

      res.status(200).json(tasks)

   } catch (err) {
      res.status(500).json({ error: err.message })
   }
}
exports.readTaskById=async(req,res)=>
{
    try{
        const task=await Task.findOne({
            _id:req.params.id,
            user:req.user.id
        })
        res.json(task)

    }catch(error){
        res.json(error);

    }
}


exports.updateTask=async(req,res)=>
{
     const task=await Task.findOneAndUpdate({
        _id:req.params.id,
        user:req.user.id,
     },
    {
        title:req.body.title,
        description:req.body.description,
        Status:req.body.Status
    },{new:true})
    if(!task)
    {
        res.json({msg:"no task exist"})
    }
    res.json(task);
}
exports.updateTaskPatch=async(req,res)=>
{try{
     const task=await Task.findOneAndUpdate({
        _id:req.params.id,
        user:req.user.id,
     },
   req.body,
   {new:true})
    if(!task)
    {
        res.json({msg:"no task exist"})
    }
    res.json(task);
}catch(error)
{
    res.send(error);
}
}


exports.deleteTask=async(req,res)=>
{
    try{
        const task=await Task.findOneAndDelete({
            _id:req.params.id,
            user:req.user.id
        })
        res.json(task)
    }
    catch(error)
    {
        res.json(error)
    }
}