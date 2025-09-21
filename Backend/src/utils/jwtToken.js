import { JWT_SECRET } from "../configs/serverConfig.js"
import jwt from 'jsonwebtoken';

export const generateJwtToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '5d' });
}

export const verifyJwtToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
}