const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userDetailsSchema = new Schema({
    userId: {
        type: String,
        required: true,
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
    password: {
        type: String,
    },
    image: {
        type: String,
    },
    name: {
        type: String,
    },
    gender: {
        type: String,
    },
    userType: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
    },
    emailId: {
        type: String,
    },
    status: {
        type: String,
        enum: ['CREATED', 'ACTIVE', 'DEACTIVATED', 'DELETED'],
        required: true,
    },
    isPhoneNumberValidated: {
        type: Boolean,
    },
    isEmailIdValidated: {
        type: Boolean,
    },
    joinedThrough: {
        type: String,
        required: true,
    },
    referralCode: {
        type: String,
    },
    referredBy: {
        type: String,
    },

});
module.exports = mongoose.model('userdetails', userDetailsSchema)

