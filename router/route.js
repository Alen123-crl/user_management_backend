const express=require('express')
const route=express.Router()
const UserController=require('../controllers/usercontroller')

route.post('/api/add', UserController.addUser);
route.get('/api/all', UserController.getAllUsers);
route.put('/api/edit/:id', UserController.editUser); // update user by ID


module.exports=route