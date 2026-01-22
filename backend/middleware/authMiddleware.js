// const jwt=require('jsonwebtoken')
// exports.protect=(req,res,next)=>{
//     const token=req.headers.authorization
//     if(!token || !token.startsWith('Bearer'))
//     {
//         res.status(401).json({msg:"Not authorized"});
//     }
//     try{
//         token=token.split(' ')[1];
//         const decode =jwt.verify(token,process.env.JWT_SECRET)
//         req.user=decode
//         next()// moves to next middleware or route
//     }catch(err)
//     {
//         res.send("Invalid token");
//     }
// }
const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
    let token = req.headers.authorization;

    if (!token || !token.startsWith('Bearer')) {
        return res.status(401).json({ msg: "Not authorized" });
    }

    try {
        token = token.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded; // decoded.id must exist
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Invalid token" });
    }
};
