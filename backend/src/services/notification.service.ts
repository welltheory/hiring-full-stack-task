import { prisma } from '$prisma/client';

// NOTIFICATIONS_REVIEW: LOW - "type" here should be an enum.  Check seed.ts for
// the list of types.
export type NotificationServiceSendParams = {
  userId: string;
  message: string;
  type: string;
};

export class NotificationService {
  async getNotificationById(notificationId: string) {
    return prisma.notification.findUnique({
      where: { id: notificationId },
    });
  }

  async send(data: NotificationServiceSendParams) {
    const MAX_RETRIES = 3;
    const RETRY_DELAY = 1000;

    // NOTIFICATIONS_REVIEW: LOW - This check is redundant because the types are
    // enforced by the ts compiler.
    if (!data.userId || !data.message || !data.type) {
      throw new Error('Missing required fields');
    }

    try {
      // NOTIFICATIONS_REVIEW: LOW - this argument is reconstructing the same
      // payload the service is getting in the first place.
      const notification = await prisma.notification.create({
        data: {
          userId: data.userId,
          message: data.message,
          type: data.type,
        },
      });

      return notification;
    } catch (error) {
      console.error('Failed to send notification:', error);
      // NOTIFICATIONS_REVIEW: LOW - Rethrowing the same error that was caught
      // is an antipattern.  This error should be caught in the controller so
      // that the stack trace can be preserved.
      throw error;
    }
  }

  async markAsRead(notificationId: string) {
    const notification = await prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    return prisma.notification.update({
      where: { id: notificationId },
      data: { readAt: new Date() },
    });
  }

  async markAllAsRead(userId: string) {
    return prisma.notification.updateMany({
      where: { userId },
      data: { readAt: new Date() },
    });
  }
}
