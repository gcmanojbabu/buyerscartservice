const mongoose8 = require("mongoose");
const Schema8 = mongoose8.Schema;

const orderDetailsSchema = new Schema8({
  orderId: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    required: true,
  },
  Amount: {
    type: Object,
    required: true,
  },
  paymentId: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["CREATED", "ONHOLD", "DELETED", "COMPLETED"],
    required: true,
  },
  orderInfo: {
    type: Object,
    required: true,
  },
  createdAt: {
    type: String,
    required: true,
  },
  updatedAt: {
    type: String,
  },
  createdBy: {
    type: String,
    required: true,
  },
  updatedBy: {
    type: String,
  },
});
module.exports = mongoose8.model("orderDetails", orderDetailsSchema);
