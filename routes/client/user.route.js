const express = require("express");
const router = express.Router();

const controller = require("../../controllers/client/user.controller")
const validate = require("../../validates/client/user.validate")
const authMiddleware = require("../../middlewares/client/auth.midleware")

router.get("/register", controller.register)

router.post("/register", validate.registerPost, controller.registerPost)

router.get("/login", controller.login,)

router.post("/login", controller.loginPost,)

router.get("/logout", controller.logout,)

router.get("/password/forgot", controller.forgotPassword,)

router.post("/password/forgot", validate.forgotPasswordPost, controller.forgotPasswordPost)

router.get("/password/otp", controller.otpPassword)

router.post("/password/otp", controller.otpPasswordPost)

router.get("/password/reset", authMiddleware.requireAuth, controller.resetPassword);

router.post("/password/reset", authMiddleware.requireAuth, validate.resetPasswordPost, controller.resetPasswordPost)

router.get("/info", authMiddleware.requireAuth, controller.info)

module.exports = router;
