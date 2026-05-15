import { Router } from "express";
import Authcontroller from "../controller/Authcontroller.js";
import AuthMiderwere from "../middlewere/AuthMiderwere.js";

const router = Router()

router.post("/register", Authcontroller.register)
router.post("/login", Authcontroller.login)
router.get("/getUser",AuthMiderwere, Authcontroller.getAllUser)
router.get("/createRoles", Authcontroller.createRoles)

export default router