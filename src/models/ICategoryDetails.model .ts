const mongoose4 = require("mongoose");
const Schema4 = mongoose4.Schema;

const categoryDetailsSchema = new Schema1({
  categoryId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  actualName: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  discountPercentage: {
    type: String,
    required: true,
  },
  validTill: {
    type: String,
    required: true,
  },
  createdAt: {
    type: String,
    required: true,
  },
  updatedAt: {
    type: String,
    required: true,
  },
  createdBy: {
    type: String,
    required: true,
  },
  updatedBy: {
    type: String,
    required: true,
  },
});

module.exports = mongoose4.model("categoryDetails", categoryDetailsSchema);
