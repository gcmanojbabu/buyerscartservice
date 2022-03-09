const mongoose7 = require("mongoose");
const Schema7 = mongoose7.Schema;

const cartDetailsSchema = new Schema7({
  userId: {
    type: String,
    required: true,
  },
  createdAt: {
    type: String,
    required: true,
  },
  createdBy: {
    type: String,
    required: true,
  },
  updatedAt: {
    type: String,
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
    enum: ["CREATED", "ACTIVE", "DEACTIVATED", "DELETED"],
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
module.exports = mongoose7.model("userdetails", userDetailsSchema);
