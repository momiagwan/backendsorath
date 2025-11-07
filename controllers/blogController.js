import Blog from "../models/blog.js";

export const createBlog = async (req, res) => {
  const { title, content, category } = req.body;
  const blog = new Blog({ title, content, category });
  await blog.save();
  res.json(blog);
};

export const getAllBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
};

export const getBlogsByCategory = async (req, res) => {
  const { category } = req.params;
  const blogs = await Blog.find({ category });
  res.json(blogs);
};

export const updateBlog = async (req, res) => {
  const { id } = req.params;
  const { title, content, category } = req.body;
  const updated = await Blog.findByIdAndUpdate(id, { title, content, category }, { new: true });
  res.json(updated);
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  await Blog.findByIdAndDelete(id);
  res.json({ message: "Blog deleted" });
};