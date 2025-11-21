const ProductModel = require("./../models/product.model");

/**
 * Stock Validation Middleware
 * Checks if requested quantity is available in stock
 * Attaches product details to req.product
 */
const validateStock = async (req, res, next) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    const product = await ProductModel.findById(product_id);
    if (!product) {
      return res
        .status(404)
        .json({ msg: `product with id: ${product_id} is not found.` });
    }

    if (product.quantity < quantity) {
      return res
        .status(400)
        .json({ msg: `Insufficient stock. Available: ${product.quantity}` });
    }

    req.product = product;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = validateStock;

// Requirements:

// Use before add-to-cart endpoint -
// Check if requested quantity is available in stock
// Return 400 with message: "Insufficient stock. Available: X"
// Attach product details to req.product
