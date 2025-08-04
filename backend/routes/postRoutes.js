const express = require("express");
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostsByUser,
  deletePost,
  editPost,
  likePost,
} = require("../controllers/postController");
const { protect } = require("../middleware/authMiddleware");

// Create post
router.post("/", protect, createPost);

// Get all public posts
router.get("/", getAllPosts);

// Get posts by user ID
router.get("/user/:userId", getPostsByUser);

// Delete a post
router.delete("/:id", protect, deletePost);

// Edit a post
router.put("/:id", protect, editPost);

// Like/unlike a post
router.patch("/:id/like", protect, likePost);

module.exports = router;
