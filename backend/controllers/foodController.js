import path from "path";
import foodModel from "../models/foodModel.js";
import fs from "fs"
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// add food item

const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })

    try {
        await food.save()
        res.json({ success: true, message: "Food added" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

// all food list

const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({})
        res.json({ success: true, data: foods })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

const getFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.params.idFood)
        res.json({ success: true, data: food })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error fetching food" })
    }
}

const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id)
        fs.unlink(`uploads/${food.image}`, () => { })

        await foodModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Food Removed" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}


const updateFood = async (req, res) => {
    try {
        const id = req.params.idFood

        const { name, description, price, category, oldImage } = req.body

        let updatedData = {
            name,
            description,
            price,
            category,
        }

        if (req.file) {
            updatedData.image = req.file.filename

            const oldPath = path.join(__dirname, '..', 'uploads', oldImage)
            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath)
            }
        }

        await foodModel.findByIdAndUpdate(id, updatedData)
        res.json({ success: true, message: 'Food updated successfully' });
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: 'Update failed' })
    }
}

export { addFood, listFood, removeFood, getFood, updateFood }