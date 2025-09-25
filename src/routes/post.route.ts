import { Router } from "express"
import { getAllPosts, createPost, deletePost, getPostById, updatePost } from "../controllers/post.controller.js"

const router = Router()

router.get('/', getAllPosts)
router.post('/create', createPost)
router.get('/:id', getPostById)
router.put('/edit/:id', updatePost)
router.delete('/delete/:id', deletePost)

export default router