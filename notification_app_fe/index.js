const log = require("../logging_middleware/logger");

// Priority Map
const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1
};

// Fetch Notifications
const fetchNotifications = async () => {
  log("INFO", "Fetch started");

  try {
    const res = await fetch("http://20.207.122.201/evaluation-service/notifications");

    log("INFO", "API response received", { status: res.status });

    const data = await res.json();

    log("INFO", "Data parsed", { count: data.notifications.length });

    return data.notifications;

  } catch (error) {
    log("ERROR", "Fetch failed", { error: error.message });
    throw error;
  }
};

// Process Notifications
const processNotifications = (notifications) => {
  log("INFO", "Processing started", { total: notifications.length });

  const sorted = notifications.sort((a, b) => {
    if (priorityMap[b.Type] !== priorityMap[a.Type]) {
      return priorityMap[b.Type] - priorityMap[a.Type];
    }
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });

  log("INFO", "Sorting completed");

  const top10 = sorted.slice(0, 10);

  log("INFO", "Top 10 extracted");

  return top10;
};

// Main Function
const main = async () => {
  log("INFO", "Application started");

  try {
    const notifications = await fetchNotifications();
    const result = processNotifications(notifications);

    log("INFO", "Process completed");

    console.log("\n===== TOP 10 NOTIFICATIONS =====\n");
    console.log(result);

  } catch (error) {
    log("ERROR", "Application failed", { error: error.message });
  }
};

main();