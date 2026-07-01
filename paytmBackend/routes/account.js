const express = require('express');

const router = express.Router();

router.use(express.json())

router.put('/updatePassword', (req, res) => {
    res.json("Update your password");
})

module.exports = router;