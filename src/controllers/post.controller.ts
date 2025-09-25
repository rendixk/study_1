import type { Request, Response, NextFunction } from "express"
import * as PostService from '../services/post.service.js'
import { successResponse } from "../utils/responseFormarter.util.js"
import { NotFoundError } from "../errors/notFound.error.js"
import { BadRequestError } from "../errors/badRequest.error.js"
import chalk from "chalk"

// Create
export const createPost = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const postData = req.body
        if(!postData.title || !postData.content) {
            throw new BadRequestError("Title and Content are required")
        }
        console.log(chalk.cyan("Controller: Handling request to create a new post..."))
        const newPost = await PostService.createPost(postData)
        successResponse(res, newPost, "Post created successfully", 201)
        console.log(chalk.greenBright("Post created successfully"))
    }
    catch (error) {
        next(error)
    }
}

// Read (all)
export const getAllPosts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log(chalk.cyanBright("Controller: Handling request to get all post..."))
        console.log(chalk.greenBright("Controller: Handled Successfully"))
        const posts = await PostService.getAllPosts()
        successResponse(res, posts, "Successfully retrieved all posts.", 200)
        console.log(chalk.greenBright("Successfully retrieved all posts."))
    } 
    catch (error) {
        next(error)
    }
}

// Read (one)
export const getPostById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if(!req.params.id) {
            throw new BadRequestError("Post ID is required")
        }
        const id = parseInt(req.params.id)
        if(isNaN(id)) {
            throw new BadRequestError("Invalid Post ID")
        }
        console.log(chalk.cyanBright(`Controller: Handling request to get post by ID: ${id}`))
        const post = await PostService.getPostById(id)

        if(!post) {
            throw new NotFoundError(`Post with ID: ${id}`)
        }
        successResponse(res, post, "Successfully retrieved post")
        console.log(chalk.greenBright("Successfully retrieved post"))
    } 
    catch (error) {
        next(error)
    }
}

// Update
export const updatePost = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if(!req.params.id) {
            throw new BadRequestError("Post ID is required")
        }
        const id = parseInt(req.params.id)
        if(isNaN(id)) {
            throw new BadRequestError(`Post with ID ${id} not found`)
        }
        const postData = req.body
        console.log(chalk.cyanBright(`Controller: Handling request to update post with ID: ${id}`))
        const updatePost = await PostService.updatePost(id, postData)
        successResponse(res, updatePost, "Post updated successfully")
        console.log(chalk.greenBright("Post updated successfully"))
    } 
    catch (error) {
        next(error)
    }
}

// Delete
export const deletePost = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if(!req.params.id) {
            throw new BadRequestError("Post ID is required")
        }
        const id = parseInt(req.params.id)
        if(isNaN(id)) {
            throw new BadRequestError("Invalid Post ID")
        }
        console.log(chalk.cyanBright(`Controller: Handling request to delete post with ID: ${id}...`))
        await PostService.deletePost(id)
        successResponse(res, null, "Post Deleted Successfully")
        console.log(chalk.greenBright("Post Deleted Successfully"))
    } 
    catch (error) {
        next(error)
    }
}