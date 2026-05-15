import Role from "../model/Role.js";
import User from "../model/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

function createAccessToken(id, role) {
    const payload = { id, role }

    return jwt.sign(payload, process.env.secret_key, { expiresIn: "24h" });
}

class Authcontroller{
    async register(req, res) {
        try {
            const { username, password } = req.body
            const candidate = await User.findOne({ username })
            if (candidate) {
                return res.status(400).json({ message: "Прикинь такой пользователь уже существует" })
            }
            const hashPassword = bcrypt.hashSync(password, 3)
            const user = new User({ 
                username, 
                password: hashPassword 
            })
            
            await user.save()
            return res.json({ message: "прикинь пользователь создан" })

        } catch (e) {
            console.log("ты по моему где то тут ошибся:", e)
            res.status(400).json({ message: "Еррор ин регистрайшен" })
        }   
    }

    async login(req, res) {
        try {
            const { username, password } = req.body;
            const candidate = await User.findOne({ username })
            if (!candidate) {
                return res.status(400).json({ message: "Прикинь такого пользователя нет" })
            }
            const validPassword = bcrypt.compareSync(password, candidate.password)

            if (!validPassword) {
                return res.status(400).json({ message: "Прикинь неверный пароль" })
            }

            const token = createAccessToken(candidate._id, candidate.role)
            return res.json({ token });

        } catch (e) {
            console.log(e)
            res.status(400).json({ message: "prikinь error in login" })
        }
    }
    async getAllUser(req,res){
        try{
            const users = await Users.find()
            return res.json(users)
        }catch(e){
            console.log(e);
            res.status(400).json({massage:e})
        }   
    }
    async createRoles(req, res) {
        try {
            await Role.deleteMany({})
            const userRole = new Role({ value: "USER" })
            const adminRole = new Role({ value: "ADMIN" })
            await userRole.save()
            await adminRole.save()
            return res.json({ message: "Прикинь, роли USER и ADMIN успешно созданы" })
        } catch (e) {
            console.log(e)
            res.status(500).json({ message: "Прикинь, ошибка при создании ролей", error: e })
        }   
    }
}

export default new Authcontroller()