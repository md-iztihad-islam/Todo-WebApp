import { findUserByEmailRepository } from "../repositories/userRepository.js";
import { verifyJwtToken } from "../utils/jwtToken.js";

async function isAuthenticate(req, res, next){
    try {
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Unauthorized: No token provided"
            })
        }

        const response = verifyJwtToken(token);

        // console.log("Decoded JWT token: ", response);

        const user = await findUserByEmailRepository(response.email);

        if(!user){
            return res.status(401).json({
                success: false,
                message: "Unauthorized: Invalid token"
            })
        }

        req.user = user;

        next();
    } catch (error) {
        console.log("Error in isAuthenticate middleware: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error in isAuthenticate middleware"
        })
    }
}

export default isAuthenticate;