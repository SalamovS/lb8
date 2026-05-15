import { Router } from "express"
import PostController from "../controller/PostController.js"
import AuthMiderwere from "../middlewere/AuthMiderwere.js"
import CheckOwnerOrAdmin from "../middlewere/CheckOwnerOrAdmin.js"

const router = Router()

router.get("/posts", PostController.getAll)
router.post("/posts", AuthMiderwere, PostController.create) 
router.put("/posts/:id", AuthMiderwere, CheckOwnerOrAdmin, PostController.update)
router.delete("/posts/:id", AuthMiderwere, CheckOwnerOrAdmin, PostController.delete)

export default router