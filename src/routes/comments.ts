import { Router } from 'express';
import { 
  createComment, 
  getCommentsByProject, 
  updateComment, 
  deleteComment 
} from '../controllers';
import { authenticateToken } from '../middleware';

const router = Router();

// Public routes
router.get('/project/:projectId', getCommentsByProject);

// Protected routes
router.use(authenticateToken);
router.post('/', createComment);
router.put('/:id', updateComment);
router.delete('/:id', deleteComment);

export default router;
