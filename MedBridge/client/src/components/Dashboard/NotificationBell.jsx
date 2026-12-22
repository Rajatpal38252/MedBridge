import { useEffect, useRef, useState } from "react";
import {
  Bell,
  CheckCheck,
  Clock3,
  HeartHandshake,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { mockNotifications } from "../../data/mockNotifications";

const iconMap = {
  request: HeartHandshake,
  donation: Pill,
  verification: ShieldCheck,
  approval: Sparkles,
};

function formatRelativeTime(timestamp) {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diffMinutes = Math.max(1, Math.round((now - then) / 60000));

  if (diffMinutes < 60) {
    return `${diffMinutes} min ago`;
  }

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  }

  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) {
    return "Yesterday";
  }

  return `${diffDays} days ago`;
}

function normalizeNotification(item) {
  return {
    ...item,
    timestamp: item.timestamp || item.time || new Date().toISOString(),
    isRead: item.isRead ?? item.unread ?? false,
  };
}

function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => mockNotifications.map(normalizeNotification));
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative rounded-full p-2 text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
        aria-label="Open notifications"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-88 max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
              <p className="text-xs text-gray-500">
                {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
              </p>
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">
                No notifications yet.
              </div>
            ) : (
              notifications.map((item) => {
                const Icon = iconMap[item.type] || Bell;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3 transition ${
                      item.isRead
                        ? "border-gray-100 bg-gray-50"
                        : "border-blue-100 bg-blue-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`rounded-full p-2 ${item.isRead ? "bg-white text-gray-500" : "bg-blue-100 text-blue-600"}`}>
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                          <span className="flex items-center gap-1 text-[11px] text-gray-500">
                            <Clock3 className="h-3 w-3" />
                            {formatRelativeTime(item.timestamp)}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">{item.message}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
