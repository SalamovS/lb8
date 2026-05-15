import Post from "../model/Post.js";

class PostController {
    async getAll(req, res) {
        try {
            const posts = await Post.find()
            return res.json(posts)
        } catch (e) {
            res.status(500).json(e)
        }
    }

    async create(req, res) {
        try {
            const { title, content } = req.body
            const post = await Post.create({ title, content, author: req.user.id })
            return res.json(post)
        } catch (e) {
            res.status(500).json(e)
        }
    }

    async update(req, res) {
        try {
            const post = req.post
            post.title = req.body.title || post.title
            post.content = req.body.content || post.content
            
            await post.save()
            return res.json(post)
        } catch (e) {
            res.status(500).json(e)
        }
    }

    async delete(req, res) {
        try {
            const post = req.post
            await post.deleteOne()
            return res.json({ message: "Пост успешно удален" })
        } catch (e) {
            res.status(500).json(e)
        }
    }
}

export default new PostController()