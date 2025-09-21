import express from 'express';
import { getProfileController, signInController, signOutController, signUpController, updateUserController } from '../../controllers/userController.js';
import isAuthenticate from '../../middleware/isAuthenticate.js';
import { validate } from '../../validators/zodValidator.js';
import { zodSignUpSchema } from '../../validators/zodSignUpSchema.js';
import { zodSignInSchema } from '../../validators/zodSignInSchema.js';

const router = express.Router();

router.post("/signup", validate(zodSignUpSchema), signUpController);
router.post("/signin", validate(zodSignInSchema), signInController);
router.post("/signout", isAuthenticate, signOutController);
router.get("/profile", isAuthenticate, getProfileController);
router.put("/update", isAuthenticate, updateUserController);

export default router;