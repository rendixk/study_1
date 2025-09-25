import { Router } from "express"
import chalk from "chalk"

const router = Router()

const response = {
    status: 200,
    title: "Api Test",
    message: "Hello Guys",
}

router.get('/', (req, res) => {
    console.log(chalk.greenBright("Accessed Successfully."))
    res.status(200).json(response)
})

export default router