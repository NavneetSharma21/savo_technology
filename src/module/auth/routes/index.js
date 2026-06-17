import { Router } from "express";
import container from "../../../../dependency.js"
import { signupValidator } from "../validators/signupValidator.js";
import { loginValidator } from "../validators/loginValidator.js";
const auth = Router();

const { userAuthController } = container.cradle;

auth.post("/register", signupValidator, (req, res, next) => {
    userAuthController.signup(req, res, next);
})

auth.post("/login", loginValidator, (req, res, next) => {
    userAuthController.login(req, res, next);
})

export { auth }; 