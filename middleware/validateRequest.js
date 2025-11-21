/**
 * Request Validation Middleware
 * Validates add-to-cart request body
 */
const validateRequest = (req, res, next) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    if (!user_id || !product_id || !quantity) {
      return res.status(400).json({ msg: "All the 3 fields are required" });
    }

    const quantityNum = Number(quantity);

    if (
      !Number.isInteger(quantityNum) ||
      quantityNum < 1 ||
      quantityNum > 100
    ) {
      return res
        .status(400)
        .json({ msg: "quantity should be positive integer between 1 and 100" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = validateRequest;

// Requirements:

// Validate required fields: user_id, product_id, quantity
// Ensure quantity is positive integer between 1-100
// Return 400 with clear error messages
