import mongoose from "mongoose";
import bcryptjs from "bcryptjs";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function(emailvalue) {
                return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(emailvalue);
            },
            message: "Please enter a valid email address"
        }
    },
    password: {
        type: String,
        required: true,
        minLength: 8,
    }
}, { timestamps: true })


userSchema.pre("save", function hashPassword(next){
    const user = this;

    if(!user.isModified("password")){
        return next();
    }

    const SALT = bcryptjs.genSaltSync(10);

    const hashedPassword = bcryptjs.hashSync(user.password, SALT);

    user.password = hashedPassword;

    next();
})

const User = mongoose.model("User", userSchema);

export default User;