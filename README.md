
# 🖥️ Node.js OS Delegation Playground

![Node.js](https://img.shields.io/badge/Node.js-14+-green)
![License: MIT](https://img.shields.io/badge/License-MIT-blue)
![Purpose: Learning](https://img.shields.io/badge/Purpose-Learning-orange)

> A hands-on, professional playground to explore how Node.js delegates **filesystem and network operations** to the **OS**, using **libuv** and the **thread pool**.

---

## 📘 Overview

This repository is designed to teach and demonstrate **how Node.js interacts with the operating system** for I/O operations, including:

- **Filesystem operations** (`fs.readFile`, `fs.createReadStream`)
- **Network operations** (HTTP & TCP clients/servers)
- **Thread pool saturation and performance**
- **Event loop behavior and OS delegation**

> The goal is to understand **when Node.js relies on OS async capabilities** versus its **internal thread pool**, and how this affects performance and scalability in real-world applications.

---

## 🧩 Repository Structure

```bash
nodejs-os-delegation-playground/
├─ codes/
│  ├─ fs-threadpool-saturation.js
│  ├─ fs-stream-vs-readfile.js
│  ├─ http-client-timing.js
│  ├─ http-server.js
│  ├─ tcp-echo-server.js
│  └─ tcp-client-stress.js
│  └─ 00-readme.md        # Detailed explanation of all demos
├─ package.json
├─ LICENSE
├─ .gitignore
└─ README.md              # Professional overview & instructions
```

---

## ⚙️ Installation

```bash
git clone https://github.com/Maryam-Skaik/nodejs-os-delegation-playground.git
cd nodejs-os-delegation-playground
npm install
```
> Requires **Node.js 14+**

---

## 🚀 Running the Demos

Each demo demonstrates a specific OS delegation concept:

### 1️⃣ Filesystem: Thread Pool vs Streaming

`fs-threadpool-saturation.js`

Simulates multiple `fs.readFile` calls in parallel to **saturate the thread pool**.

```bash
node codes/fs-threadpool-saturation.js
```

**Purpose:**

- Understand **libuv thread pool usage** for file I/O.
- See how Node.js delegates blocking file reads to threads.
- Learn about **delays under heavy file I/O**.

---

`fs-stream-vs-readfile.js`

Compares `fs.createReadStream` with traditional `fs.readFile`.

```bash
node codes/fs-stream-vs-readfile.js
```

**Purpose:**

- Observe **streaming large files efficiently**.
- Learn when Node.js can rely on **OS async mechanisms** (modern Linux) vs thread pool.
- Useful in **large-scale file processing**.

---

### 2️⃣ Network: HTTP Requests

`http-server.js`

A simple HTTP server that simulates work for 100ms per request.

```bash
node codes/http-server.js
```

`http-client-timing.js`

**Makes 100 parallel HTTP requests** to the local server and logs response timing.

```bash
node codes/http-client-timing.js
```

**Purpose:**

- Demonstrate how Node.js delegates **network I/O to the OS**.
- Learn that **no thread pool is used for network I/O**, as modern OSes provide asynchronous networking.
- See timing differences when making multiple simultaneous requests.

---

### 3️⃣ Network: TCP Echo Server & Stress Test

`tcp-echo-server.js`

A TCP server that echoes all incoming messages.

```bash
node codes/tcp-echo-server.js
```

`tcp-client-stress.js`

Spawns **200 parallel TCP clients**, each sending 20 messages.

```bash
node codes/tcp-client-stress.js
```

**Purpose:**

- Explore **TCP network delegation** in Node.js.
- Understand **how Node.js relies on the OS for async TCP handling**.
- Simulate **high concurrency** without blocking the event loop.

---

## 📊 OS Delegation Diagrams

### 1️⃣ Filesystem Delegation & Thread Pool Saturation

```mermaid
flowchart LR
    JS[Node.js JS Layer] -->|fs.readFile / fs.writeFile| LU[libuv]
    LU -->|Delegates to thread pool| TP[Thread Pool]
    TP --> OS[Operating System Filesystem]
    OS -->|Operation completed| CB[Callback queued in Event Loop]
    CB --> JS
    style TP fill:#ffcc00,stroke:#333,stroke-width:2px
    style OS fill:#66ccff,stroke:#333,stroke-width:2px
    style CB fill:#99ff99,stroke:#333,stroke-width:2px
```

**Explanation:**

- `fs.readFile` is **delegated to libuv**, which uses the **thread pool** because most OSes do not provide true async filesystem APIs.
- When the thread pool is **saturated**, callbacks wait longer in queue, demonstrating **delays under heavy parallel file reads**.
- `fs.createReadStream` allows Node.js to read files in **small chunks**, reducing thread pool pressure and memory usage.
---

### 2️⃣ Network Delegation (HTTP / TCP)

```mermaid
flowchart LR
    JS[Node.js JS Layer] -->|http.get / net.createConnection| LU[libuv]
    LU --> OS[Operating System Network Stack]
    OS -->|TCP packet received / sent| EventLoop[Event Loop Callback Queue]
    EventLoop --> JS
    style OS fill:#66ccff,stroke:#333,stroke-width:2px
    style EventLoop fill:#99ff99,stroke:#333,stroke-width:2px
```

**Explanation:**

- Node.js **does not use the thread pool** for network I/O.
- libuv delegates **socket operations directly to the OS**.
- The OS notifies Node.js when **data is ready**, and the **callback is queued in the event loop**.
- This is why HTTP and TCP servers **handle hundreds of concurrent clients** efficiently without blocking.

---

### 3️⃣ Combined View: OS Delegation for File & Network

```mermaid
flowchart TB
    subgraph Filesystem
        JS_FS[JS Layer] --> LU_FS[libuv]
        LU_FS --> TP[Thread Pool]
        TP --> OS_FS[OS Filesystem]
        OS_FS --> CB_FS[Event Loop Callback]
        CB_FS --> JS_FS
    end

    subgraph Network
        JS_NET[JS Layer] --> LU_NET[libuv]
        LU_NET --> OS_NET[OS Network Stack]
        OS_NET --> CB_NET[Event Loop Callback]
        CB_NET --> JS_NET
    end
```

**Highlights:**

- **Filesystem I/O** → may go through **thread pool** depending on OS async support.
- **Network I/O** → always goes directly to **OS async stack**.
- Event loop handles **callbacks from both paths**, maintaining **non-blocking execution**.

---

## 💡 Key Learning Outcomes

- Node.js **delegates I/O operations** differently for filesystem vs network:
    - **Filesystem**: thread pool (blocking OS APIs) or OS async if available
    - **Network**: OS async stack (no thread pool needed)
- Saturating the thread pool can **delay filesystem callbacks**, teaching concurrency limitations.
- Streaming large files reduces memory usage and avoids blocking.
- High-concurrency TCP and HTTP clients show **real OS-level delegation** in action.

---

## 🧰 How to Use in Real Projects

- Identify tasks that **may block the event loop** (large file reads, crypto, compression).
- Use **streaming** for large datasets instead of `readFile`.
- Understand **when Node.js handles network I/O efficiently** without extra threads.
- Monitor thread pool saturation for **CPU-bound operations** or many parallel file operations.
- Use these demos as **teaching tools** for team learning or onboarding new developers.

---

## 📜 License

This project is licensed under the MIT License – see [LICENSE](/LICENSE)

---

## 👩‍💻 Author

Maryam Skaik

[GitHub](https://github.com/Maryam-Skaik) | [LinkedIn](https://www.linkedin.com/in/maryam-skaik-b992bb291/)