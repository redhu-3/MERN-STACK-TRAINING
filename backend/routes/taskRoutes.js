const express=require('express')
const router=express.Router()


const{createTask,readTask,readTaskById,updateTask, updateTaskPatch, deleteTask}=require('../controller/taskController')
const{protect}=require('../middleware/authMiddleware')
router.post('/newTask',protect,createTask)
router.get('/readTask',protect,readTask)
router.get('/readTask/:id',protect,readTaskById);
router.put('/updateTask/:id',protect,updateTask);
router.patch('/updateTaskPatch/:id',protect,updateTaskPatch)
router.delete('/deleteTask/:id',protect,deleteTask)
module.exports=router