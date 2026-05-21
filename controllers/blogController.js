import { Blog } from '../models/Blog.js';

export async function getAllBlogs(req, res) {
  const { published, tag, page = 1, limit = 10 } = req.query;

  const filter = {};
  if (published !== undefined) filter.published = published === 'true';
  if (tag) filter.tags = tag;

  const skip = (Number(page) - 1) * Number(limit);

  const [blogs, total] = await Promise.all([
    Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Blog.countDocuments(filter),
  ]);

  res.json({
    data: blogs,
    page: Number(page),
    limit: Number(limit),
    total,
    pages: Math.ceil(total / Number(limit)),
  });
}

export async function getBlogBySlug(req, res) {
  const blog = await Blog.findOne({ slug: req.params.slug });
  if (!blog) return res.status(404).json({ error: 'Blog not found' });
  res.json(blog);
}

export async function createBlog(req, res) {
  const blog = await Blog.create(req.body);
  res.status(201).json(blog);
}

export async function updateBlog(req, res) {
  const blog = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!blog) return res.status(404).json({ error: 'Blog not found' });
  res.json(blog);
}

export async function deleteBlog(req, res) {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) return res.status(404).json({ error: 'Blog not found' });
  res.json({ message: 'Blog deleted' });
}