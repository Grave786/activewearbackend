const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser"); // <-- added
const connectDB = require("./db");
const authRoutes = require("./routes/authRoutes"); // updated path if needed
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const goalRoutes = require("./routes/goalRoutes");
const badgeRoutes = require("./routes/badgeRoutes");
const communityRoutes = require("./routes/communityRoutes");
const userRoutes = require("./routes/userRoutes");
// Load env vars
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  credentials: true,               // allow cookies
}));
app.use(express.json({ limit: '10mb' }));        // increased limit for images
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(cookieParser());           // <-- added

// Base route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/badges", badgeRoutes);
app.use("/api/community", communityRoutes);


app.use("/api/users", userRoutes);
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
