import express from "express"
import { addFood, listFood, removeFood, getFood, updateFood } from "../controllers/foodController.js"
import multer from "multer"


const foodRouter = express.Router()

// Image Storage Engine
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})

const upload = multer({ storage: storage })

foodRouter.post('/add', upload.single("image"), addFood)
foodRouter.put('/edit/:idFood', upload.single('image'), updateFood)
foodRouter.get('/list', listFood)
foodRouter.post('/remove', removeFood)

foodRouter.get('/edit/:idFood', getFood)

export default foodRouter