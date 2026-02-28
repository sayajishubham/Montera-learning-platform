const CartModel = require("../models/cart.model")

const CartController = {
    CatchErrorAsync: fn => {
        return (req, res, next) => {
            fn(req, res, next).catch(err => next(err))
        }
    },
    AddToCart: CatchErrorAsync(async () => {
        const { cartId, courseId } = (req.body)
        if (!courseId || !cartId) {
            return res.status(404).json({
                message: 'Id does notFound'
            })
        }
        const Cart = await CartModel.findById(cartId)
        if (!Cart) {
            return res.status(401).json({
                message: "Wrong Cart Id"
            })
        }

        // duplicate pe kam karna hai abhi 
        Cart.CartItemsId.push(courseId)
        await Cart.save()



        return res.status(200).json({
            message: "Item Added"
        })
    })

    ,
    getCart: CatchErrorAsync(async () => {
        const { cartId } = req.params
        const Cart = await CartModel.findById(cartId)

        if (!Cart) {
            return res.status(400).json({
                message: "no Cart Found"
            })
        }

        return res.status(200).json({
            Cart
        })
    })
}