import userModal from "../models/userModal.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const exits = await userModal.findOne({ email })
        if (exits) {
            return res.json({ success: false, message: "Email is already exits!!!" })
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email!!!" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password!!!" })
        }

        const salt = await bcrypt.genSalt(10)

        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModal({
            name: name,
            email: email,
            password: hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)
        res.json({ success: true, token })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}


const loginUser = async (req, res) => {
    const { email, password } = req.body

    try {
        const user = await userModal.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "User doesn't exits" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const token = createToken(user._id)
        res.json({ success: true, token })
    } catch (error) {
        console.log(error)
    }
}

export { loginUser, registerUser }