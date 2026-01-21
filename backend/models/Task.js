const mongoose=require('mongoose')
const taskSchema=mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
        },
        description:{
            type:String,
            required:true,
        },
        Status:{
            type:String,
            default:"pending",
            required:true,
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Users'
           
        }
    }
)
module.exports=mongoose.model('Tasks',taskSchema)