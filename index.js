require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./config/db')
const interview=express()
interview.use(cors())
const route=require('./router/route')
interview.use(express.json())
interview.use(route)
const PORT=5000||process.env.PORT
interview.get('/',(req,res)=>{
    res.send("welcome to port5000")
})
interview.listen(PORT,()=>{
    console.log(`inter is running on port${PORT}`);
    
})