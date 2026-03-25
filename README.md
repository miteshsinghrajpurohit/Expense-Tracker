# 💸 Expense Tracker (Full Stack Application)

A production-ready full-stack Expense Tracker application built using **React, Node.js, Express, MongoDB**, containerized with **Docker**, and deployed using **Kubernetes with Ingress**.

---

## 👉  Project Overview

* Add Income
* Add Expenses
* View Transaction History
* Dashboard Overview
* REST API Integration
* Containerized Deployment

---

## 🧑‍💻 Tech Stack


| Category        | Technologies                          |
|----------------|--------------------------------------|
| ⚙️ Backend     | Node.js, Express.js, MongoDB (Mongoose) |
| 🎨 Frontend    | React , Axios, Nginx           |
| 🚀 DevOps      | Docker, Docker Compose, Kubernetes (K8s), Nginx Ingress |

---

## 🐳 Docker Setup

### Build & Run

```bash
docker compose up --build -d
```

### 🌐 Services

| Service  | Port  |
| -------- | ----- |
| Frontend | 3000  |
| Backend  | 5000  |
| MongoDB  | 27017 |

---

## ☸️ Kubernetes Setup

### Deploy Application

```bash
kubectl apply -f k8s/
```
---

## 🌐 Ingress Routing

| Path   | Service  |
| ------ | -------- |
| `/`    | Frontend |
| `/api` | Backend  |

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

```bash
MONGO_URL=mongodb://mongodb:27017/expense
PORT=5000
```

---

## 🧪 Local Development (Without Docker)

### Backend

```bash
cd backend
npm install
npm start
```

---

### Frontend

```bash
cd frontend
npm install
npm start
```
