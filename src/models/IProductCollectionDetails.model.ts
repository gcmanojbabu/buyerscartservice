const mongoose11 = require("mongoose");
const Schema11 = mongoose11.Schema;

const productCollectionDetailsSchema = new Schema11({
  productCollectionId: {
    type: String,
    required: true,
  },
  productCollectionName: {
    type: String,
    required: true,
  },
  productCollectionList: {
    type: Array,
    required: true,
  },
  status: {
    type: String,
    enum: ["CREATED", "REMOVED", "ACTIVE", "DEACTIVATED", "DELETED"],
    required: true,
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

module.exports = mongoose11.model("productCollectionDetails", productCollectionDetailsSchema);
