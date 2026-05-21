import { Router } from 'express';
import {
  getAllBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog
} from '../controllers/blogController.js';
import { protect, restrictTo } from '../middleware/auth.js';

const router = Router();

router.get('/',       getAllBlogs);
router.get('/:slug',  getBlogBySlug);
router.post('/',      protect, restrictTo('admin'), createBlog);
router.patch('/:id',  protect, restrictTo('admin'), updateBlog);
router.delete('/:id', protect, restrictTo('admin'), deleteBlog);

export default router;