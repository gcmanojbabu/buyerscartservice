const mongoose3 = require("mongoose");
const Schema3 = mongoose3.Schema;

const productDetailsSchema = new Schema3({
  productId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  information: {
    type: Object,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  media: {
    type: Object,
  },
  discountId: {
    type: String,
  },
  categoryId: {
    type: String,
  },
  status: {
    type: String,
    required: true,
  },
  relatedProductsId: {
    type: String,
  },
  addonDetails: {
    type: String,
  },
  variation: {
    type: Object,
  },
  sellerId: {
    type: String,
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

module.exports = mongoose3.model("productDetails", productDetailsSchema);
