const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const log = require("../logging_middleware/logger");

const app = express();
app.use(cors());
app.use(express.json());

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1
};


const getAccessToken = async () => {
  log("INFO", "Requesting access token");

  try {
    const res = await fetch("http://20.207.122.201/evaluation-service/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: "aa5567@srmist.edu.in",
        name: "aarushi agarwal",
        rollNo: "ra2311003010046",
        accessCode: "QkbpxH",
        clientID: "a59e0f4b-a9f0-4341-8f03-4ccae36f1669",
        clientSecret: "faJMPPBNuQRfPbXZ"
      })
    });

    const data = await res.json();

    log("INFO", "Auth API response", { data: JSON.stringify(data) });

    if (!data.access_token) {
      throw new Error("Token not received from auth API");
    }

    log("INFO", "Access token extracted");

    return data.access_token;

  } catch (error) {
    log("ERROR", "Token fetch failed", { error: error.message });
    throw error;
  }
};

const getProcessedNotifications = async () => {
  log("INFO", "Fetching notifications");

  try {
    const token = await getAccessToken();

    const res = await fetch("http://20.207.122.201/evaluation-service/notifications", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    log("INFO", "Response received", { status: res.status });

    const data = await res.json();

    log("INFO", "Raw API response", { data: JSON.stringify(data) });


    let notifications = [];

    if (Array.isArray(data)) {
      notifications = data;
    } else if (Array.isArray(data.notifications)) {
      notifications = data.notifications;
    } else if (data.data && Array.isArray(data.data)) {
      notifications = data.data;
    } else if (data.data && Array.isArray(data.data.notifications)) {
      notifications = data.data.notifications;
    } else {
      throw new Error("Invalid API response structure");
    }

    log("INFO", "Data parsed", { count: notifications.length });

    // 🔹 Sort logic
    const sorted = notifications.sort((a, b) => {
      if (priorityMap[b.Type] !== priorityMap[a.Type]) {
        return priorityMap[b.Type] - priorityMap[a.Type];
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    log("INFO", "Sorting completed");

    return sorted;

  } catch (error) {
    log("ERROR", "Processing failed", { error: error.message });
    throw error;
  }
};

app.get("/api/notifications", async (req, res) => {
  log("INFO", "Client requested notifications");

  try {
    const data = await getProcessedNotifications();
    const top10 = data.slice(0, 10);

    log("INFO", "Sending response");

    res.json({
      success: true,
      data: top10
    });

  } catch (error) {
    log("ERROR", "Request failed", { error: error.message });

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});


app.listen(5000, () => {
  log("INFO", "Server running on port 5000");
});