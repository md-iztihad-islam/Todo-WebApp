import { createUserRepository, findUserByEmailRepository, findUserByIdRepository, updateUserRepository } from "../repositories/userRepository.js";
import bcryptjs from 'bcryptjs';
import { generateJwtToken } from "../utils/jwtToken.js";

export const signUpService = async ( userObject ) => {
    try {
        const newUser = await createUserRepository(userObject);
        return newUser;
    } catch (error) {
        console.log("Error in signUpService: ", error);
        console.log("Error message: ", error.message);
        if(error.message.includes("duplicate key error")){
            throw {
                status: 400,
                message: "Email or username already exists"
            }
        }
        throw error;
    }
};

export const signInService = async (userObject) => {
    try {
        const user = await findUserByEmailRepository(userObject.email);

        if(!user){
            throw{
                status: 401,
                message: "Invalid credentials"
            }
        }

        const isPasswordValidate = bcryptjs.compareSync(userObject.password, user.password);

        if(!isPasswordValidate){
            throw{
                status: 401,
                message: "Invalid credentials"
            }
        }

        const token = generateJwtToken({
            id: user._id,
            email: user.email,
            username: user.username
        })

        return { user, token };
    } catch (error) {
        console.log("Error in signInService: ", error);
        throw error;
    }
}

export const signOutService = async () => {
    try {
        const response = {
            success: true,
            message: "User signed out successfully",
        }

        return response;
    } catch (error) {
        console.log("Error in signOutService: ", error);
        throw error;
    }
};

export const getProfileService = async (userId) => {
    try {
        const user = await findUserByIdRepository(userId);

        if(!user){
            throw { 
                status: 404,
                message: "User not found"
            }
        }

        return user;
    } catch (error) {
        console.log("Error in getProfileService: ", error);
        throw error;
    }
};

export const updateUserService = async (userId, updateObject) => {
    try {
        const updatedUser = await updateUserRepository(userId, updateObject);
        return updatedUser;
    } catch (error) {
        console.log("Error in updateProfileService: ", error);
        throw error;
    }
};