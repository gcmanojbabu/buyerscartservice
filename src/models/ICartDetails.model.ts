const mongoose7 = require("mongoose");
const Schema7 = mongoose7.Schema;

const cartDetailsSchema = new Schema7({
  cartId: {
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
  status: {
    type: String,
    enum: ["CREATED", "REMOVED", "ACTIVE", "DEACTIVATED", "DELETED"],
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
module.exports = mongoose7.model("cartdetails", cartDetailsSchema);
