// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;

const sessionDetailsSchema = new Schema({
    sessionDetailsId: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    authToken: {
        type: String,
        required: true,
    },
    refreshToken: {
        type: String,
    },
    createdAt: {
        type: Date,
        required: true,
    },
    createdBy: {
        type: String,
        required: true,
    },
    updatedAt: {
        type: Date,
    },
    updatedBy: {
        type: String,
    },
    expiry: {
        type: String,
    },
    loginThrough: {
        type: String,
    },
    isLoggedOut: {
        type: Boolean,
    }
});

module.exports = mongoose.model('sessionDetails', sessionDetailsSchema)

