// src/controllers/cartController.js
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// -------------------- Get User Cart --------------------
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id }).populate("items.productId", "name price images");
    if (!cart) cart = { items: [], total: 0 };
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Add item to cart --------------------
exports.addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        items: [{ productId, qty, price: product.price }],
        total: qty * product.price
      });
    } else {
      const itemIndex = cart.items.findIndex(i => i.productId.toString() === productId);
      if (itemIndex > -1) {
        cart.items[itemIndex].qty += qty;
      } else {
        cart.items.push({ productId, qty, price: product.price });
      }
      cart.total = cart.items.reduce((sum, item) => sum + item.qty * item.price, 0);
    }

    await cart.save();
    res.status(200).json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Remove item from cart --------------------
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(i => i.productId.toString() !== productId);
    cart.total = cart.items.reduce((sum, item) => sum + item.qty * item.price, 0);

    await cart.save();
    res.json({ message: "Item removed from cart", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Clear cart --------------------
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user._id });
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
