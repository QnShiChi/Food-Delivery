import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://pdqnshichi2005:0837386074@cluster0.iqrcojn.mongodb.net/food-del")
        .then(() => {
            console.log("DB Connected")
        })
}