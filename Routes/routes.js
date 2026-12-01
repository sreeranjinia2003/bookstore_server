const express=require('express')
const userController=require('../controller/userController')
const bookController=require('../controller/bookController')
// const { Route } = require('react-router-dom')
const router=express.Router()
// creating a object for router() method to connect with server
const authMiddleware=require('../middleware/authMiddleWare')
const multerMiddleware=require('../middleware/multerMiddleware')
const adminauthMiddleWare = require('../middleware/adminAuthMiddleware')

// register
router.post('/register',userController.registerController)
router.post('/login',userController.loginController)
router.post('/google-login',userController.googleLoginController)
router.get('/home-books',bookController.HomeBookController)


// -----------------authorized user-------------------
router.put('/user/:id',authMiddleware,multerMiddleware.single('picture'),userController.userEditController)
router.post('/book',authMiddleware,multerMiddleware.array('uploadImages',3),bookController.addBookController)

router.get('/books',authMiddleware,bookController.allBookController)
router.get('/user-books',authMiddleware,bookController.userBookController)
router.get('/purchased-books',authMiddleware,bookController.userPurchaseBookController)
router.delete('/books/:id',authMiddleware,bookController.removeuserBookController)
router.get('/book/:id',authMiddleware,bookController.singleBookController)
router.post('/books-ai',authMiddleware,bookController.generateAbstractController)
router.get('/make-payment/:id', authMiddleware, bookController.bookPaymentController)
router.post('/verify-payment', authMiddleware, bookController.verifyPaymentController)
// -----------------authorized user admin-------------------
router.get('/users', adminauthMiddleWare, userController.alluserController)
router.get('/admin-books', adminauthMiddleWare, bookController.adminBookController)
router.put('/book-status/:id', adminauthMiddleWare, bookController.updateBookstatusController)
router.put('/admin-edit/:id', adminauthMiddleWare, multerMiddleware.single('picture'),userController.userEditController)
module.exports=router