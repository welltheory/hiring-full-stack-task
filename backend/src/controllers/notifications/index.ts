import { Request, Response, NextFunction } from 'express';
import { prisma } from '$prisma/client';
import { NotificationQueries } from '$queries/notification.queries';
import { NotificationService } from '$services/notification.service';

// NOTIFICATIONS_REVIEW: HIGH - Please don't use the "!" operator, it will
// throw an error at runtime.  Respect the compiler, it's trying to save us.
// Use a custom Request type that knows that "user" is enforced by
// the middleware.

// NOTIFICATIONS_REVIEW: MEDIUM - Implement the notification service in this
// controller as has already been done with the NotificationQueries.
export class NotificationsController {
  private notificationQueries: NotificationQueries;
  private notificationService: NotificationService;

  constructor() {
    this.notificationQueries = new NotificationQueries();
    this.notificationService = new NotificationService();
  }

  /**
   * POST /api/notifications
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // NOTIFICATIONS_REVIEW: MEDIUM - See above, this should be the
      // notification service.
      const notification = await prisma.notification.create({
        data: {
          // See above comment about ! operators
          userId: req.user!.id,
          message: req.body.message,
          type: req.body.type,
        },
      });

      res.json(notification);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications
   * Get all notifications for authenticated user
   */
  async getForUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // See above comment about ! operators
      const notifications = await this.notificationQueries.getNotificationsForUser(req.user!.id);
      res.json(notifications);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications/unread-count
   * Get unread notification count for authenticated user
   */
  async getUnreadCount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // NOTIFICATIONS_REVIEW: MEDIUM - This should be going through the
      // NotificationQueries instead of directly to prisma.
      const count = await prisma.notification.count({
        where: {
          // See above comment about ! operators
          userId: req.user!.id,
          readAt: null,
        },
      });
      res.json({ count });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/notifications/mark-all-as-read
   * Mark all notifications for authenticated user as read
   */
  async markAllAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }
      const notifications = await this.notificationService.markAllAsRead(req.user.id);
      res.json(notifications);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/notifications/mark-as-read/:notification_id
   * Mark a specific notification for authenticated user as read
   */
  async markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const notification = await this.notificationService.getNotificationById(req.params.notification_id);
      if (!notification) {
        throw new Error('Notification not found');
      }
      if (notification.userId !== req.user.id) {
        throw new Error('Cannot mark message as read, message belongs to another user');
      }
      await this.notificationService.markAsRead(req.params.notification_id);

      res.status(200).json({
        success: true,
        message: 'Notification marked as read',
      });
    } catch (error) {
      next(error);
    }
  }
}
