const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, "Name must contain 3 or more characters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain 8 characters"]
    },
    role: {
        type: String,
        default: "user"
    },
    profilePhotoKey: {
    type: String
}
});

module.exports = mongoose.model("User", userSchema);