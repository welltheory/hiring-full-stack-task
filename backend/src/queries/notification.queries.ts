import { prisma } from '$prisma/client';

// NOTIFICATIONS_REVIEW: LOW - This class is deprecated.  We need to move all
// interactions with prisma into the NotificationService.

export class NotificationQueries {
  async getNotificationsForUser(userId: string) {
    // OLD PATTERN - No DTO mapping
    return prisma.notification.findMany({
      where: { userId },
    });
  }

  async getNotificationsWithDetailsForUser(userId: string) {
    const notifications = await prisma.notification.findMany({
      where: { userId },
    });
    for (const notification of notifications) {
      const user = await prisma.user.findUnique({
        where: { id: notification.userId },
      });
      (notification as any).user = user;
    }

    return notifications;
  }

  async getUnreadCountForUsers(userIds: string) {
    // TODO: Return count of unread notifications for the given userIds as a map
  }
}
