const express = require('express');
const cors = require('cors');

const app = express();
const mainRouter = require('./routes/index')

app.use(cors());

app.use('/api/v1', mainRouter)

app.post('/signup', (req, res) => {
    
})

app.post('/signin', (req, res) => {
    res.json('Signin')
})

app.put('/updateProfile', (req, res) => {
    res.json('updateProfile')
})

app.listen(3000, () => console.log("Server running on port 3000"))