import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogsByCategory,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.get("/category/:category", getBlogsByCategory);
router.post("/", adminAuth, createBlog);
router.put("/:id", adminAuth, updateBlog);
router.delete("/:id", adminAuth, deleteBlog);

export default router;