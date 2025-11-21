const CartModel = require("./../models/cart.model")
const CartItemModel=require("./../models/cartitem.model")

/**
 * Add product to cart
 * POST /api/cart/items
 */
const addToCart = async (req, res, next) => {
  try {
    // TODO: Implement add to cart logic
    // 1. Get or create active cart for user
    // 2. Check if item already exists in cart
    // 3. Update quantity or insert new item
    // 4. Store price_at_addition
    // 5. Return updated cart with all items
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Calculate discount for cart
 * POST /api/cart/:cartId/calculate-discount
 */
const calculateDiscount = async (req, res, next) => {
  try {
    // TODO: Implement discount calculation
    // Rules:
    // 1. Bulk Discount: total quantity >= 10, apply 10% discount
    // 2. Category Discount: 3+ electronics items, apply 15% on electronics
    // 3. Cart Value Discount: cart total > $200, apply $25 flat discount
    // 4. Apply highest single discount only (no stacking)

    const cartId = req.params;

    const cartItem = await CartItemModel.fineOne({cart_id:cartId});

    if (!cartItem) {
      return res.status(404).json({ msg: `Cart with id: ${cartId} not found` });
    }

    let highestSingleDiscount = 0;

    if()

    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Get active cart for user
 * GET /api/cart/:userId/active
 */
const getActiveCart = async (req, res, next) => {
  try {
    // TODO: Implement optimized cart retrieval
    // - Use JOIN to avoid N+1 query problem
    // - Return cart even if empty
    // - Single database call

//     Retrieve active cart with all items and product details
// Avoid N+1 query problem - use JOIN
// Return cart even if empty (empty items array)
    // Query should execute in single database call
    

    // NOTE - 2 DB calls
    const userId = req.params;
    const cart = await CartModel.findOne({ user_id: userId ,status:"Active"});
    if (!cart) {
      return res.status(200).json({ cart });
    }
    const cartItem = await CartItemModel.findOne({ cart_id: cart._id }).populate("product_id");
    
    // NOTE - 1 DB call
    // we can use mongoose.aggregation - and perform left join using lookup

    res.status(200).json({ cartItem});
  } catch (error) {
    next(error);
  }
};

/**
 * Validate inventory for cart items
 * POST /api/cart/validate-inventory
 */
const validateInventory = async (req, res, next) => {
  try {
    // TODO: Implement inventory validation
    // - Check all items in cart have sufficient stock
    // - Return list of out-of-stock or low-stock items
    // - Use efficient single query with aggregation
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Checkout cart and create order
 * POST /api/cart/:cartId/checkout
 */
const checkout = async (req, res, next) => {
  try {
    // TODO: Implement checkout with transaction
    // Steps:
    // 1. Validate all items have sufficient stock
    // 2. Calculate final amount with discount
    // 3. Create order record
    // 4. Reduce stock quantity for each product
    // 5. Update cart status to 'checked_out'
    // Use database transaction - rollback if any step fails
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addToCart,
  calculateDiscount,
  getActiveCart,
  validateInventory,
  checkout
};

