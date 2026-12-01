require('dotenv').config()
const cors=require('cors')
const express=require('express')

const router = require('./Routes/routes')
require('./config/db')

// create server using express
const server=express()
// ie express return cheyyunna instance anu our actual server

//enable cors in server
server.use(cors())
server.use(express.json())
server.use(router)
server.use('/uploads',express.static('./uploads'))

// set up port number to run server on internet
const PORT=process.env.PORT

// start server to listen client req to that port

server.listen(PORT,()=>{
    console.log("server runnig and waiting for client request");
    // listen is used to give client  
})
// code for responding the server
// ie aa path lu rq vanna how to handle that logic is given as second argument

// handling global error in server using application specific middleware
server.use((err,req,res,next)=>{
    res.status(500).json(err.message)
    // 500-server error
})
server.get('/',(req,res)=>{
    res.status(200).send(`<h1>server running and waiting for client request  !!!</h1>`)
    // by using send we can also give html tags inside it

})