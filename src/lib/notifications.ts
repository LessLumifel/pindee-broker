type NotificationPayload = Record<string, unknown>;

export function logNotification(channel: string, payload: NotificationPayload) {
  console.info(`[notification:${channel}]`, payload);
}
