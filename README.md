# 📢 Campus Notification System

A full-stack notification platform built as part of a campus hiring evaluation.
This system prioritizes and displays important notifications such as **Placements, Results, and Events** with real-time filtering and user interaction.

---

## 🚀 Features

### 🔹 Backend (Stage 1)

* Secure API integration with authentication
* Custom **Logging Middleware** for request tracking
* Priority-based sorting:

  * Placement > Result > Event
* Efficient retrieval of **Top N notifications**
* Custom API endpoint:

  ```
  http://localhost:5000/api/notifications
  ```

---

### 🔹 Frontend (Stage 2)

* Built using **React**
* Displays notifications in a clean UI
* **Filter functionality**:

  * All
  * Placement
  * Result
  * Event
* **Priority Notifications Section** (Top 5 highlighted)
* **Seen / Unseen state handling**
* Responsive and user-friendly design

---

## 🧠 System Design Approach

### 📌 Priority Logic

Notifications are ranked based on importance:

```
Placement > Result > Event
```

### 📌 Sorting Strategy

* First by **priority**
* Then by **timestamp (latest first)**

### 📌 Efficiency Consideration

* Data is sorted once and sliced for top results
* Scalable approach: can be extended using priority queues

### 📌 Logging Middleware

* Logs:

  * API requests
  * Responses
  * Errors
* Structured logging improves debugging and traceability

---

## 🏗️ Project Structure

```
campus-notification-system/
│
├── logging_middleware/
│   └── logger.js
│
├── notification_app_be/
│   └── server.js
│
├── notification_app_fe/
│   └── React App
│
├── notification_system_design.md
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Repository

```
git clone <your-repo-link>
cd campus-notification-system
```

---

### 🔹 2. Backend Setup

```
cd notification_app_be
npm install
node server.js
```

👉 Runs on: `http://localhost:5000`

---

### 🔹 3. Frontend Setup

```
cd notification_app_fe
npm install
npm start
```

👉 Runs on: `http://localhost:3000`

---

## 🔗 API Flow

```
Frontend (React)
        ↓
Backend (Node.js Express)
        ↓
External Evaluation API (Authenticated)
```

---

## 📸 Screenshots
<img width="1046" height="901" alt="image" src="https://github.com/user-attachments/assets/8e3c8f11-8276-4795-af6f-6b9686b9d154" />

* Backend API response (Top notifications)
  <img width="1910" height="878" alt="image" src="https://github.com/user-attachments/assets/c3d3fc77-21bf-4686-9a5d-e3ad68c216f1" />

* Frontend UI (Desktop view)
  <img width="1913" height="884" alt="image" src="https://github.com/user-attachments/assets/63a73539-94e5-486d-a6d8-82e4fd20e627" />
<img width="1920" height="879" alt="image" src="https://github.com/user-attachments/assets/46013aa4-356e-4498-ad65-d26cece64145" />

* Frontend UI (Mobile view)
 <img width="1920" height="864" alt="image" src="https://github.com/user-attachments/assets/2d210b86-f271-406f-a122-9e193174ae0a" />


---

## 🎥 Demo

A short video demonstrating:

* Notification display
* Filtering
* Seen/unseen behavior
* Priority section

---

## 🛠️ Technologies Used

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Styling:** Vanilla CSS
* **API Handling:** Fetch API
* **Logging:** Custom Middleware

---

## ⚠️ Notes

* No database used (as per instructions)
* Notifications fetched dynamically from API
* Logging middleware used throughout backend logic

---

## 👩‍💻 Author

**Aarushi Agarwal**
Roll No: RA2311003010046

---

## ✅ Conclusion

This project demonstrates:

* Clean API integration
* Structured backend design
* Interactive frontend experience
* Real-world notification prioritization system

---

⭐ If you found this project useful, feel free to star the repository!
