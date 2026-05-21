import { Router } from 'express';
import {
  createContact,
  getAllContacts,
  markAsRead,
  deleteContact
} from '../controllers/contactController.js';
import { protect, restrictTo } from '../middleware/auth.js';

const router = Router();

router.post('/',          createContact);
router.get('/',           protect, restrictTo('admin'), getAllContacts);
router.patch('/:id/read', protect, restrictTo('admin'), markAsRead);
router.delete('/:id',     protect, restrictTo('admin'), deleteContact);

export default router;