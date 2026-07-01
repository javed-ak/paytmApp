const express = require('express');
const router = express.Router();
const { userSignup, userSignin } = require('../types');

router.use(express.json());

router.post('/signup', (req, res) => {
    const signupPayload = req.body;
    const parsedPayload = userSignup.safeParse(signupPayload);

    if(!parsedPayload.success){
        return res.status(400).json({msg: "Inputs are not correct"});
    }
    res.json({msg: "You are good to go"})
})

router.post('/signin', (req, res) => {
    const signinPayload = req.body;
    const parsedPayload = userSignin.safeParse(signinPayload);

    if(!parsedPayload.success){
        return res.status(400).json({msg: "Inputs are not correct"});
    }
    res.json({msg: "You are good to go"})
})

module.exports = router;