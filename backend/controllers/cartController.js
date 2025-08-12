import userModal from "../models/userModal.js"
import { removeZero } from "../utils/commonUsing.js"


const addToCart = async (req, res) => {

    try {
        let userData = await userModal.findById(req.body.userId)
        let cartData = await userData.cartData
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1
        } else {
            cartData[req.body.itemId] += 1
        }

        await userModal.findByIdAndUpdate(req.body.userId, { cartData })
        res.json({ success: true, message: "Added To Cart" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

const removeFormCart = async (req, res) => {
    try {
        const userData = await userModal.findById(req.body.userId)
        let cartData = await userData.cartData
        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1
        }
        cartData = removeZero(cartData)
        await userModal.findByIdAndUpdate(req.body.userId, { cartData })
        res.json({ success: true, message: "Removed from cart" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

const getCart = async (req, res) => {
    try {
        const userData = await userModal.findById(req.body.userId)
        const cartData = await userData.cartData
        res.json({ success: true, cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

export { addToCart, removeFormCart, getCart }