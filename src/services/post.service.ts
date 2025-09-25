import { prisma } from "../prisma/prisma.js"
import chalk from "chalk"

// Create
export const createPost = async(postData: { title: string, content: string, author: string, published: boolean }) => {
    console.log(chalk.cyanBright("Service: Creating new post in the database..."))
    return await prisma.post.create({
        data: postData
    })
}

// Read All
export const getAllPosts = async () => {
    console.log(chalk.cyanBright("Service: Fetching all posts from the database..."))
    console.log(chalk.greenBright("Service: Fetched Successfully."))
    return await prisma.post.findMany()
}

// Read By ID
export const getPostById = async (id: number) => {
    console.log(chalk.cyanBright(`Service: Fetching post with ID: ${id}...`))
    return await prisma.post.findUnique({
        where: { id }
    })
}

// Update (Still By Id)
export const updatePost = async (id: number, postData: { title?: string, conten?: string, published?: boolean }) => {
    console.log(chalk.cyanBright(`Service: Updating post with ID: ${id}...`))
    return await prisma.post.update({
        where: { id },
        data: postData,
        select: {
            title: true,
            content: true,
            author: true,
            published: true,
            updatedAt: true
        }
    })
}

// Delete (Still By ID)
export const deletePost = async (id: number) => {
    console.log(chalk.cyanBright(`Service: Deleting post with ID: ${id}...`))
    return await prisma.post.delete({
        where: { id }
    })
}