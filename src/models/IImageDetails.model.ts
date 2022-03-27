const mongoose10 = require("mongoose");
const Schema10 = mongoose10.Schema;

const imageDetailsSchema = new Schema10({
  createdAt: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
});
module.exports = mongoose10.model("imageDetails", imageDetailsSchema);



