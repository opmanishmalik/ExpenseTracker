const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,  // Ensures email is unique
    },
    password: {
        type: String,
        required: true,
    },
    expense_id: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expense'  // Use correct capitalization for the reference model
    }],
}, {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
});

const userModel = mongoose.model('User', userSchema); // Corrected name to 'User'

module.exports = userModel;
