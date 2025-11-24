// Notification system

function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  const bgColor =
    type === "warning"
      ? "bg-yellow-500"
      : type === "error"
      ? "bg-red-500"
      : type === "success"
      ? "bg-green-500"
      : "bg-indigo-500";

  // Calculate vertical position based on existing notifications
  const existingNotifications = document.querySelectorAll(
    ".notification-toast"
  );
  const offset = existingNotifications.length * 70; // 70px per notification

  notification.className = `notification-toast fixed right-4 ${bgColor} text-white px-6 py-3 rounded-xl shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
  notification.style.top = `${16 + offset}px`; // 16px base + offset
  notification.innerHTML = `
        <div class="flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span>${message}</span>
        </div>
    `;
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.classList.remove("translate-x-full");
    notification.classList.add("translate-x-0");
  }, 10);

  // Animate out and remove
  setTimeout(() => {
    notification.classList.remove("translate-x-0");
    notification.classList.add("translate-x-full", "opacity-0");
    setTimeout(() => {
      notification.remove();
      // Reposition remaining notifications
      repositionNotifications();
    }, 300);
  }, 3000);
}

function repositionNotifications() {
  const notifications = document.querySelectorAll(".notification-toast");
  notifications.forEach((notif, index) => {
    notif.style.top = `${16 + index * 70}px`;
  });
}
