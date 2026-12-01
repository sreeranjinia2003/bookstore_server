
const books = require('../modals/bookModel');

// const { checkout } = require('../routes/routes');

const stripe = require('stripe')(process.env.STRIPE_SC)
const { GoogleGenerativeAI } = require("@google/generative-ai")
exports.addBookController = async (req, res) => {
    console.log("inside addBookController");



    const { title, author, pages, imgUrl, price, discountPrice, abstract, publisher, isbn, language, category } = req.body
    console.log(req.body);
    console.log(req.files);

    const uploadImages = req.files.map(file => file.filename)
    const sellerMail = req.payload

    const existingBook = await books.findOne({ title, sellerMail })
    console.log(existingBook);

    if (existingBook) {
        res.status(409).json("book already added")
    }
    else {
        const newbook = await books.create({ title, author, pages, imgUrl, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages, sellerMail })

        res.status(201).json(newbook)
    }

    res.status(200).json("response received")


}
exports.HomeBookController = async (req, res) => {
    console.log("iside GetHomePage controller");
    const homeBooks = await books.find().sort({ _id: -1 }).limit(4)
    console.log(homeBooks);

    res.status(200).json(homeBooks)

}
exports.allBookController = async (req, res) => {
    console.log("iside allBook controller");
    const loginUsermail = req.payload
    const searchkey = req.query.search
    // console.log(searchkey);

    const allBooks = await books.find({ sellerMail: { $ne: loginUsermail }, title: { $regex: searchkey, $options: "i" } })


    res.status(200).json(allBooks)

}
exports.userBookController = async (req, res) => {
    console.log("iside userBookController");
    const loginUsermail = req.payload
    const userBooks = await books.find({ sellerMail: loginUsermail })


    res.status(200).json(userBooks)

}
exports.userPurchaseBookController = async (req, res) => {
    console.log("iside userPurchaseBookController");
    const loginUsermail = req.payload
    const userBoughtBooks = await books.find({ buyerMail: loginUsermail })


    res.status(200).json(userBoughtBooks)

}
exports.removeuserBookController = async (req, res) => {
    console.log("iside removeuserBookController");
    const { id } = req.params
    const removeBook = await books.findByIdAndDelete(id)

    res.status(200).json(removeBook)

}
exports.singleBookController = async (req, res) => {
    console.log("iside singleBookController");
    const { id } = req.params
    const BookDetails = await books.findById({ _id: id })

    res.status(200).json(BookDetails)

}


exports.bookPaymentController = async (req, res) => {

    const { id } = req.params
    const loginUserMail = req.payload

    const bookDetails = await books.findById(id)

    const session = await stripe.checkout.sessions.create({
        line_items: [{
            price_data: {
                currency: "usd",
                product_data: {
                    name: bookDetails?.title
                },
                unit_amount: Math.round(bookDetails.discountPrice * 100)
            },
            quantity: 1
        }],
        mode: 'payment',
        metadata: {
            bookId: id,
            buyerEmail: loginUserMail
        },
        success_url: "https://bookstore-eta-five.vercel.app/success?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: "https://bookstore-eta-five.vercel.app/cancel"
    })

    console.log(session)
    res.status(200).json({ checkouturl: session.url })
}
exports.verifyPaymentController = async (req, res) => {

    console.log(verifyPaymentController);
    const { sessionId } = req.body
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    if (session.payment_status == 'paid') {
        const bookid = session.metadata.bookId
        const email = session.metadata.buyerEmail
        const book = await books.findOne({ _id: bookid })
        book.status = 'sold'
        book.buyerMail = email
        await book.save()

        res.status(200).json({ message: "payment verified", book })

    }
    else {
        res.status(400).json("payment not completed")
    }
}
exports.adminBookController = async (req, res) => {
    console.log("inside adminBookController");

    // console.log(searchkey);


    const allBooks = await books.find()

    res.status(200).json(allBooks)

}
exports.updateBookstatusController = async (req, res) => {
    console.log("inside updateBookstatusController");

    const { id } = req.params
    const existingBook = await books.findById({ _id: id })
    existingBook.status = 'Approved'
    await existingBook.save()
    res.status(200).json(existingBook)



}
// get book abstract using gemini api
exports.generateAbstractController = async (req, res) => {
    console.log('inside generateAbstractController');
    const { title } = req.body
    console.log(title);
    
   const GenAI = new GoogleGenerativeAI(process.env.GEMINI__API)
    // model creation
    const model = GenAI.getGenerativeModel({ model: "gemini-3.5-flash" })
    const result = await model.generateContent(`give me a short abstract of the book ${title} as plain text`)
    const reply=result.response
    console.log(reply.candidates[0].content.parts[0]);
    res.status(200).json({
        success:true,
        data:title,
        content: reply.candidates[0].content.parts[0].text
    })
    


}