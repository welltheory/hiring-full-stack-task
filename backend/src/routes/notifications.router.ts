import { Router } from 'express';
import { NotificationsController } from '$controllers/notifications';

const router: Router = Router();
const controller = new NotificationsController();

// NOTIFICATIONS_REVIEW: MEDIUM - We will need to add routes for a few more
// notification operations: /markAllAsRead, /markAsRead/:id
router.get('/', controller.getForUser);
router.get('/unread-count', controller.getUnreadCount);
router.post('/', controller.create);
router.post('/mark-all-as-read', controller.markAllAsRead);
router.post('/mark-as-read/:notification_id', controller.markAsRead);

export default router;
