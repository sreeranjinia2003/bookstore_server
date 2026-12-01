const multer=require('multer')

// define storage for upload file
const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        // delay comes while uploading so used callback
        callback(null,'./uploads')
        // no errors are defining while uploading so used null
    },
    filename:(req,file,callback)=>{
        callback(null,`Image-${Date.now()}-${file.originalname}`)
        // same name koduthal file duplication occurs .so we used current time 
    }
})
// this returns a copy of uploading diskstorage



// fun for file filtering
const fileFilter=(req,file,callback)=>{
    // over internet a file type passing is mime(here mime type is image)
    if(file.mimetype.startsWith('image/')){
        callback(null,true)
        // if data need to be stored then give true as 2nd argument
    }
    else{
        callback(null,false)
    }
}
const multerMiddleware=multer({storage,fileFilter}) 
// returns a multer instance
module.exports=multerMiddleware