import { Router } from 'express';
import { 
  createProject, 
  getProjects, 
  getProjectById, 
  updateProject, 
  deleteProject, 
  getProjectsByUser 
} from '../controllers';
import { authenticateToken, optionalAuth, upload, handleUploadError } from '../middleware';

const router = Router();

// Public routes
router.get('/', optionalAuth, getProjects);
router.get('/:id', getProjectById);
router.get('/user/:userId', getProjectsByUser);

// Protected routes
router.use(authenticateToken);
router.post('/', upload.single('projectImage'), handleUploadError, createProject);
router.put('/:id', upload.single('projectImage'), handleUploadError, updateProject);
router.delete('/:id', deleteProject);

export default router;
