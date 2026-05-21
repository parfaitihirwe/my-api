import { Router } from 'express';
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';
import { protect, restrictTo } from '../middleware/auth.js';

const router = Router();

router.get('/',     getAllProjects);
router.get('/:id',  getProjectById);
router.post('/',      protect, restrictTo('admin'), createProject);
router.patch('/:id',  protect, restrictTo('admin'), updateProject);
router.delete('/:id', protect, restrictTo('admin'), deleteProject);

export default router;