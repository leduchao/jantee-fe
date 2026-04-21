export const DISPLAY_TIMEZONE = "Asia/Ho_Chi_Minh";

export function formatMessageTime(input: string | Date) {
  const date = new Date(input);
  const now = new Date("2026-04-21T10:20:00.000Z"); // chỉ dùng cho mock ổn định

  const isSameDay =
    date.toLocaleDateString("en-CA", { timeZone: DISPLAY_TIMEZONE }) ===
    now.toLocaleDateString("en-CA", { timeZone: DISPLAY_TIMEZONE });

  const yesterday = new Date(now);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);

  const isYesterday =
    date.toLocaleDateString("en-CA", { timeZone: DISPLAY_TIMEZONE }) ===
    yesterday.toLocaleDateString("en-CA", { timeZone: DISPLAY_TIMEZONE });

  if (isSameDay) {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: DISPLAY_TIMEZONE,
    });
  }

  if (isYesterday) {
    return "Yesterday";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    timeZone: DISPLAY_TIMEZONE,
  });
}
