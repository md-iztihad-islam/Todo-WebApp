import User from "../schemas/userSchema.js";

export const createUserRepository = async ( userObject ) => {
    try {
        const newUser = await User.create(userObject);
        return newUser;
    } catch (error) {
        console.log("Error in createUserRepository: ", error);
        throw error;
    }
};

export const findUserByEmailRepository = async ( email ) => {
    try {
        const user = await User.findOne({ email: email });
        return user;
    } catch (error) {
        console.log("Error in findUserByEmailRepository: ", error);
        throw error;
    }
};

export const findUserByIdRepository = async ( userId ) => {
    try {
        const user = await User.findById(userId);
        return user;
    } catch (error) {
        console.log("Error in findUserByIdRepository: ", error);
        throw error;
    }
};

export const getAllUsersRepository = async () => {
    try {
        const users = await User.find();
        return users;
    } catch (error) {
        console.log("Error in getAllUsersRepository: ", error);
        throw error;
    }
};

export const updateUserRepository = async ( userId, updateObject ) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(userId, updateObject, { new: true });
        return updatedUser;
    } catch (error) {
        console.log("Error in updateUserRepository: ", error);
        throw error;
    }
};