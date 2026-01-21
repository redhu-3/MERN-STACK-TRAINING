const express=require('express')
const router=express.Router()
const{createTask}=require('../controller/taskController')
router.post('/newTask',createTask)
module.exports=router