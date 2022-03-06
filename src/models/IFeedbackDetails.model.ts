const mongoose6 = require("mongoose");
const Schema6 = mongoose6.Schema;

const feedbackDetailsSchema = new Schema6({
  feedbackId: {
    type: String,
  },
  userId: {
    type: String,
  },
  productId: {
    type: String,
  },
  status: {
    type: String,
  },
  message: {
    type: String,
  },
  rating: {
    type: String,
  },
  feedbackFrom: {
    type: String,
  },
  media: {
    type: Object,
  },
  createdAt: {
    type: String,
  },
  updatedAt: {
    type: String,
  },
  createdBy: {
    type: String,
  },
  updatedBy: {
    type: String,
  },
});

module.exports = mongoose6.model("feedbackDetails", feedbackDetailsSchema);
