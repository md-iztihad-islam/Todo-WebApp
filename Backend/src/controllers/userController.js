import { getProfileService, signInService, signOutService, signUpService, updateUserService } from "../services/userService.js";

export const signUpController = async (req, res) => {
    try {
        const userObject = req.body;

        const newUser = await signUpService(userObject);

        if(!newUser){
            return res.status(400).json({
                success: false,
                message: "User could not be created"
            })
        }

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        })
    } catch (error) {
        console.log("Error in signUpController: ", error);
        if(error.status){
            return res.status(error.status).json({
                success: false,
                message: error.message
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error in signUpController"
        })
    }
};

export const signInController = async (req, res) => {
    try {
        const userObject = req.body;

        const response = await signInService(userObject);

        return res.status(200).cookie("token", response.token, {httpOnly: true, sameSite: "strict", maxAge: 5*86400*1000}).json({
            success: true,
            message: "User signed in successfully",
            data: response.user
        })
    } catch (error) {
        console.log("Error in signInController: ", error);
        if(error.status){
            return res.status(error.status).json({
                success: false,
                message: error.message
            })
        }


        return res.status(500).json({
            success: false,
            message: "Internal server error in signInController"
        })
    }
};

export const signOutController = async (req, res) => {
    try {
        const userId = req.user.id;
        if(!userId){
            return res.status(400).json({
                success: false,
                message: "User already signed out or invalid user"
            })
        }
        const response = await signOutService();

        return res.status(200).clearCookie("token", {httpOnly: true, sameSite: "strict"}).json({
            success: true,
            message: response.message
        })
    } catch (error) {
        console.log("Error in signOutController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error in signOutController"
        })
    }
};

export const getProfileController = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await getProfileService(userId);

        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            data: user
        })
    } catch (error) {
        console.log("Error in getProfileController: ", error);
        if(error.status){
            return res.status(error.status).json({
                success: false,
                message: error.message
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error in getProfileController"
        })
    }
};

export const updateUserController = async (req, res) => {
    try {
        const usedId = req.user.id;
        const updateObject = req.body;

        const updatedUser = await updateUserService(usedId, updateObject);

        return res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: updatedUser
        })
    } catch (error) {
        console.log("Error in updateProfileController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error in updateProfileController"
        })
    }
};