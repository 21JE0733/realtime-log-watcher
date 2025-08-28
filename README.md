# 📜 Real-time Log Watcher

A real-time log monitoring solution built with **Node.js**, **Express**, and **WebSockets**.  
It streams updates from a server log file to a web client in real time (like `tail -f`) without page refreshes.

---

## 📖 Features
- Streams logs to browser **in real time**.
- Shows the **last 10 lines** when the client connects.
- Only sends **new log entries** (not the entire file).
- Supports **multiple clients** at the same time.
- Simple and lightweight implementation.

---

## 🛠 Tech Stack
- Node.js
- Express.js
- WebSockets (`ws`)
- HTML, JavaScript (frontend)

---

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start server
npm start

# Open in browser
http://localhost:3000
```

---

## 📂 Project Structure

```
shared_log_watcher/
│── server.js        # Backend (log watcher + WebSocket server)
│── logfile.log      # Append-only log file
│── public/
│   └── index.html   # Client page
│── package.json
│── README.md
```

---

## 🔮 Future Improvements
- Add authentication for secure log access
- Filtering logs by keywords or severity
- Deploy on cloud (Heroku, Render, AWS)

---

## 📜 License
MIT License
