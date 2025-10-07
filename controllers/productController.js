const Product = require("../models/Product");

// -------------------- Get all products --------------------
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, minPrice, maxPrice } = req.query;

    // Build filters
    let filter = {};
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(filter);

    res.json({ total, page: Number(page), limit: Number(limit), products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get product by ID --------------------
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Create product (Admin) --------------------
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, sizes, stock, category, images } = req.body;

    // Convert images to base64 if they are sent as files
    const imageBlobs = images ? images.map(img => img) : []; // assume frontend sends base64 string

    const product = new Product({
      name,
      description,
      price,
      sizes,
      stock,
      category,
      images: imageBlobs
    });

    await product.save();
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Update product (Admin) --------------------
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, sizes, stock, category, images } = req.body;

    const updatedData = { name, description, price, sizes, stock, category };
    if (images) updatedData.images = images; // update images if provided

    const product = await Product.findByIdAndUpdate(req.params.id, updatedData, { new: true });

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product updated successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Delete product (Admin) --------------------
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
