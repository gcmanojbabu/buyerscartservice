const mongoose9 = require("mongoose");
const Schema9 = mongoose9.Schema;

const orderItemDetailsSchema = new Schema9({
  orderItemId: {
    type: String,
    required: true,
  },
  orderId: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
  quantity: {
    type: String,
    required: true,
  },
  productPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["CREATED", "ONHOLD", "DELETED", "COMPLETED", "PAID", "DELIVERED"],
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
module.exports = mongoose9.model("orderItemDetails", orderItemDetailsSchema);
