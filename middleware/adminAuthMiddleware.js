// 

const jwt = require('jsonwebtoken')

const adminauthMiddleWare = (req, res, next) => {
    console.log("inside auth middleware")

    const authHeader = req.headers['authorization']

    if (!authHeader) {
        return res.status(401).json("Token is missing")
    }

    const token = authHeader.split(" ")[1]

    if (token) {
        try {
            const jwtResponse = jwt.verify(token, process.env.JWT_SECRET)

            console.log(jwtResponse)

            req.payload = jwtResponse.userEmail
            const role=jwtResponse.role
            if(role=='admin'){
                  next()
            }
            else{
                res.status(401).json("Authorization failed....unauthorized user")
            }

          
        }
        catch (err) {
            return res.status(401).json("Invalid token....Please login")
        }
    }
    else {
        return res.status(401).json("Authorization failed. Token is missing")
    }
}

module.exports = adminauthMiddleWare