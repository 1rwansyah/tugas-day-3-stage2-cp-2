import { Router } from 'express';
import { getposts } from '../controllers/post-controller'; 

const router = Router();

router.get('/posts', getposts);

export default router;
