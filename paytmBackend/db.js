const mongoose = require('mongoose');

mongoose.connect('')

const userSchema = mongoose.Schema({
    username: String,
    firstName: String,
    lastName: String,
    password: String
})

const user = mongoose.model('users', userSchema);

module.exports = {
    user
}