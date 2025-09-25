import express from 'express'
import postRoute from './routes/post.route.js'
import openingRoute from './routes/opening.js'
import { errorHandler } from './middleware/errorHandler.middleware.js'

export const app = express()

app.use(express.json())

app.use('/', openingRoute)
app.use('/post', postRoute)

app.use(errorHandler)

export default app