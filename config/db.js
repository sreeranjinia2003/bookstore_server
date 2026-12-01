const mongoose=require('mongoose')
const connectionString=process.env.CONNECTION_STRING

// for connecting 
mongoose.connect(connectionString).then(res=>{
    console.log("server connected with mongoDB");
    
}).catch(err=>{
    console.log("connection failed ! !");
    console.log(err); 
})
// it returns a promise so resolve it using then and catch or async await