const mongoose = require("mongoose");

const CartItemSchema = new mongoose.Schema({
  cart_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cart",
    required: true,
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  quantity: {
    type: Number,
    default: 0,
    required: true,
  },
  price_at_adition: {
    type: Number,
    default: 0,
    required: true,
  },
});

module.exports = mongoose.model("CartItem", CartItemSchema);
