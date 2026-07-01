const z = require('zod');

const userSignup = z.object({
    username: z.string().email(),
    firstName: z.string(),
    lastName: z.string(),
    password: z.string().min(6)
})

const userSignin = z.object({
    username: z.string().email(),
    password: z.string().min(6)
})

module.exports = {
    userSignup, userSignin
}