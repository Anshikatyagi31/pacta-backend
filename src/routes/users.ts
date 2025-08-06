import { Router } from 'express';
import { getUsers, getUserById, getUserByUsername } from '../controllers';

const router = Router();

router.get('/', getUsers);
router.get('/id/:id', getUserById);
router.get('/username/:username', getUserByUsername);

export default router;
