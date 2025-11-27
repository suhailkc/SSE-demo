# 🔄 Server-Sent Events (SSE) Demo

A simple Node.js + Express example showing how **Server-Sent Events (SSE)** work — allowing the server to **push real-time updates** to the browser without constant client requests.

---

## 🧠 What is Server-Sent Events (SSE)?

**Server-Sent Events (SSE)** is a lightweight and efficient way for a **server to send continuous updates** to a **web client** over a **single HTTP connection**.

Unlike regular APIs (which require the client to ask for updates repeatedly), SSE keeps a connection open and automatically pushes new data from the server whenever it’s available.

SSE provides **one-way communication** — from **server → client** — and is perfect for:

- 📊 Live dashboards or analytics  
- 🔔 Real-time notifications  
- 🪄 Streaming logs or system status  
- ⏱️ Live clock or progress updates  

It uses the browser’s built-in **`EventSource`** API and standard HTTP — no extra libraries or WebSocket setup required.

---

## ⚙️ How It Works

1. The browser connects to the SSE endpoint using `EventSource`.
2. The server keeps the HTTP connection open.
3. The server sends messages in plain text format (`data: ...`).
4. The browser receives updates in real time.

---

## 🛠️ Project Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
npm run dev
```

### 3. Open in browser
Visit: http://localhost:3000

You’ll see live messages (like timestamps) updating automatically every few seconds — without refreshing the page.