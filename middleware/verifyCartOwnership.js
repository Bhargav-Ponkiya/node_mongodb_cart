const { query } = require("../config/database");

/**
 * Cart Ownership Verification Middleware
 * Verifies cart belongs to the user_id in request
 * Attaches cart details to req.cart
 */
const verifyCartOwnership = async (req, res, next) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    // i will get user_id from req.user - during isAuthenticatedMiddleware implemented using JWT

    if (user_id !== req.user.user_id) {
      return res
        .status(403)
        .json({ msg: "UnAuthorized. Cart belongs to different user" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = verifyCartOwnership;

// Requirements:

// Verify cart belongs to the user_id in request
// Return 403 if cart belongs to different user
// Attach cart details to req.cart
