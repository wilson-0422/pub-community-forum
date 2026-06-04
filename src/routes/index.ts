import { Router } from 'express';
import { AuthController, PostController, CommentController } from '../controllers';
import { authenticate } from '../middleware';

const router = Router();

router.get('/', PostController.index);

router.get('/posts/:id', PostController.show);
router.get('/posts/create', authenticate, PostController.create);
router.post('/posts', authenticate, PostController.store);
router.get('/posts/:id/edit', authenticate, PostController.edit);
router.post('/posts/:id/update', authenticate, PostController.update);
router.post('/posts/:id/delete', authenticate, PostController.delete);

router.post('/posts/:postId/comments', authenticate, CommentController.store);
router.post('/comments/:id/delete', authenticate, CommentController.delete);

router.post('/api/auth/register', AuthController.register);
router.post('/api/auth/login', AuthController.login);
router.get('/api/auth/me', authenticate, AuthController.me);

export default router;
