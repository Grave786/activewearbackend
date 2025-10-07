const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");

// -------------------- Create Order --------------------
exports.createOrder = async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No order items provided" });
    }

    // Calculate total and validate stock
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.productId}` });

      if (product.stock < item.qty) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }

      total += item.qty * product.price;
      orderItems.push({
        productId: product._id,
        qty: item.qty,
        price: product.price,
      });
    }

    // Create order
    const order = new Order({
      userId: req.user._id,
      items: orderItems,
      total,
      address: address || null,
    });

    // Reduce stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.qty } });
    }

    await order.save();
    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get User Orders --------------------
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate("items.productId", "name price images")
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Update Order Status (Admin) --------------------
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const validStatuses = ["pending", "shipped", "delivered"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status value. Must be one of ${validStatuses.join(", ")}` });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get All Orders (Admin) --------------------
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email phone")
      .populate("items.productId", "name price images")
      .sort({ createdAt: -1 });

    res.json({ totalOrders: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
