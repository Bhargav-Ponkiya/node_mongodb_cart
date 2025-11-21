const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: Strings,
    enum: ["Active", "Inactive", "Pending"],
    default: "Active",
  },
});

module.exports = mongoose.model("Cart", CartSchema);
