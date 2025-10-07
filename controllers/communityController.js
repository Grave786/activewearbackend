const Post = require("../models/Post");
const Like = require("../models/Like");
const Comment = require("../models/Comment");

// -------------------- Create Post --------------------
exports.createPost = async (req, res) => {
  try {
    const { content, image } = req.body;

    const post = new Post({
      userId: req.user._id,
      content,
      image: image || null // base64 blob string
    });

    await post.save();
    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get Posts --------------------
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "name avatar")
      .populate({
        path: "comments",
        populate: { path: "userId", select: "name avatar" }
      })
      .populate("likes");

    res.json({ posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Like/Unlike Post --------------------
exports.likePost = async (req, res) => {
  try {
    const { postId } = req.body;

    let like = await Like.findOne({ postId, userId: req.user._id });

    if (like) {
      // Unlike
      await Like.deleteOne({ _id: like._id });
      await Post.findByIdAndUpdate(postId, { $pull: { likes: like._id } });
      return res.json({ message: "Post unliked" });
    } else {
      // Like
      like = new Like({ postId, userId: req.user._id });
      await like.save();

      await Post.findByIdAndUpdate(postId, { $push: { likes: like._id } });
      return res.json({ message: "Post liked" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Comment on Post --------------------
exports.commentPost = async (req, res) => {
  try {
    const { postId, text } = req.body;

    const comment = new Comment({
      postId,
      userId: req.user._id,
      text
    });

    await comment.save();

    await Post.findByIdAndUpdate(postId, { $push: { comments: comment._id } });

    res.status(201).json({ message: "Comment added", comment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
