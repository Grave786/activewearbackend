const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createPost,
  getPosts,
  likePost,
  commentPost
} = require("../controllers/communityController");

const router = express.Router();

router.post("/", protect, createPost);       // create post
router.get("/", protect, getPosts);          // get all posts
router.post("/like", protect, likePost);     // like/unlike post
router.post("/comment", protect, commentPost); // comment on post

module.exports = router;
