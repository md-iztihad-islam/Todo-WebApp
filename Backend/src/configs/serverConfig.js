import dotenv from 'dotenv';

dotenv.config();

export const SERVER_PORT = process.env.SERVER_PORT || 3002;
export const DB_URL = process.env.DB_URL || "";
export const JWT_SECRET = process.env.JWT_SECRET;