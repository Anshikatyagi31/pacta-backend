import { Router } from 'express';
import { register, login, getProfile, updateProfile, updateAvatar } from '../controllers';
import { authenticateToken, upload, handleUploadError } from '../middleware';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.use(authenticateToken);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/avatar', upload.single('avatar'), handleUploadError, updateAvatar);

export default router;
