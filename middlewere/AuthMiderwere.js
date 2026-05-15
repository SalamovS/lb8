import jwt from 'jsonwebtoken';

export default function(req, res, next) {
    if (req.method === "OPTIONS") {
        next();
    }
    try {
        const token = req.headers.authorization.split(' ')[1];
        if (!token) {
            return res.status(403).json({ message: "Пользователь не авторизован" });
        }
        const decode = jwt.verify(token, process.env.secret_key);
        req.user = decode;
        next();
    } catch (e) {
        res.status(403).json({ message: "Пользователь не авторизован" });
    }
}