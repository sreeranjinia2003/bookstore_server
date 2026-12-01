
const users = require('../modals/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


exports.registerController = async (req, res) => {
    console.log("inside register controller");
    const { username, email, password, } = req.body
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        res.status(409).json("User Already Exists.....Please Login")
    }
    else {
        // if not user data has to be stored to data base.for that a object is created for users/create method
        // before that pw has to be encrypted fpr that bcrypt library is used
        const encryptedPassword = await bcrypt.hash(password, 10)
        // 10 is saltrounder a variable tha says how many times to repeat
        const newUser = await users.create({ username, email, password: encryptedPassword })
        res.status(200).json(newUser)
    }
    res.status(200).json("register request recieved")
    // just to check whether server is getting req from client

}
exports.loginController = async (req, res) => {
    const { email, password } = req.body

    const existingUser = await users.findOne({ email })
    if (existingUser) {
        // if user exist check encrypted pw with pw from user
        const ispswmatch = await bcrypt.compare(password, existingUser.password)
        if (ispswmatch) {
            // login success
            // logined user or not need to be finded.so used jsonwebtoken library
            const token = jwt.sign({ userEmail: email, role: existingUser.role }, process.env.JWT_SECRET)
            res.status(200).json({ user: existingUser, token })

        }
        else {
            res.status(409).json("invalid password")
        }
    }
    else {
        // if not present
        res.status(409).json("invalid email....please register to access BookStore")

    }
}
exports.googleLoginController = async (req, res) => {
    const { name, email, password, picture } = req.body

    const existingUser = await users.findOne({ email })

    if (existingUser) {
        // If user exists, generate token
        const token = jwt.sign(
            { userEmail: email, role: existingUser.role },
            process.env.JWT_SECRET
        )

        res.status(200).json({ user: existingUser, token })
    }
    else {
        // If user does not exist, create a new user
        const encryptedPassword = await bcrypt.hash(password, 10)
        const newUser = await users.create({ username: name, email, password: encryptedPassword, picture })
        const token = jwt.sign({ userEmail: email, role: newUser.role }, process.env.JWT_SECRET)
        res.status(200).json({ user: newUser, token })
    }
}
exports.userEditController = async (req, res) => {
    console.log("inside userEditController");
    console.log(req.body);
    // multipart/form data so need to be converted(ie parse)  so undefined is shown in terminal
    const { username, password,bio, picture } = req.body
    const { id } = req.params
    const uploadImg = req.file ? req.file.filename : picture

    // it returns data before updation,so used third one as new 

    if (password) {
        const encryptedPassword = await bcrypt.hash(password, 10)
        const updateUser = await users.findByIdAndUpdate({ _id: id }, { username, password: encryptedPassword, bio, picture: uploadImg }, { new: true })
        res.status(200).json({ message: "password updated", data: updateUser })
    }
    else {
        const updateUser = await users.findByIdAndUpdate({ _id: id }, { username, bio, picture: uploadImg }, { new: true })
        res.status(200).json(updateUser)
    }


}
exports.alluserController = async (req, res) => {
    console.log("inside alluserController");

    const userList=await users.find({role:'user'})
    res.status(200).json(userList)


}