import Post from "../model/Post.js"; 

export default async function (req, res, next) {
    try {
        const postId = req.params.id;
        const post = await Post.findById(postId)

        if (!post) {
            return res.status(404).json({ message: "Прикинь пост не найден" })
        }

        console.log("~~~ ПРИКИНЬ ПРОВЕРКА ДОСТУПА ~~~")
        console.log("Вот он хозяйн (ID):", post.author.toString())
        console.log("Вот он НИГодяй и ПИДАгог:", req.user)

        const isAdmin = req.user.role.includes("ADMIN")

        const isOwner = post.author.toString() === req.user.id

        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "Прикинье у вас нет прав на редактирование или удаление этого поста" })
        }

        req.post = post
        next()
    } catch (e) {
        console.log(e)
        return res.status(500).json({ message: "Прикинь, ошибка проверки прав" })
    }
}