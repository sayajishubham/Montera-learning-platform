const mongoose = require("mongoose")
const { schema } = require("./course.model")

const CartSchema = new mongoose.Schema({
    totalItems: Number,
    CartItemsId: [String],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    totalPrice: {
        type: Number
    }
})

CartSchema.pre("save", function (next) {
    this.totalItems = this.CartItemsId.length
    next();
});

const CartModel = mongoose.model("cart", CartSchema)

module.exports = CartModel