// -- Orders table
// CREATE TABLE IF NOT EXISTS orders (
//     id SERIAL PRIMARY KEY,
//     user_id INTEGER NOT NULL,
//     total_amount DECIMAL(10, 2) NOT NULL,
//     discount_amount DECIMAL(10, 2) DEFAULT 0,
//     final_amount DECIMAL(10, 2) NOT NULL,
//     status VARCHAR(20) DEFAULT 'pending',
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );

const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  total_amount: {
    type: Number,
    default: 0,
    required: true,
  },
  discount_amount: {
    type: Number,
    default: 0,
    required: true,
  },
  final_amount: {
    type: Number,
    default: 0,
    required: true,
  },
});

module.exports = mongoose.model("CartItem", CartSchema);
