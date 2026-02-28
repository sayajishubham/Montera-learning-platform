const express = require("express")
const Auth = require("../middleware/auth")

const CartRouter = express.Router()
CartRouter.post("/", Auth)


module.exports = CartRouter

