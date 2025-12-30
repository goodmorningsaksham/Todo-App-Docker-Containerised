# 🚀 Real-Time Geospatial Logistics Simulator

![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)

A **production-grade, real-time geospatial logistics platform** designed to simulate and manage **20+ autonomous delivery drivers** with sub-second latency.

This project demonstrates **system design at scale**, combining **real-time streaming**, **geospatial indexing**, and **transactional consistency** using a **hybrid database architecture**.

> 🔑 *Built to showcase backend performance optimization, real-time systems, and distributed data handling — ideal for engineering portfolios and resumes.*

---

## 🎥 Demo (Hosted via GitHub Issues)

📌 The complete working demo (real-time driver movement, order dispatching, and live map updates) is available via **GitHub Issues**:

➡️ **[Watch the Demo Video](../../issues)**

---

## 🏗️ System Architecture (C10K-Ready)

This system explicitly separates **Hot Data** and **Cold Data** to handle high concurrency efficiently.

### 🧠 Architecture Diagram

```mermaid
flowchart LR
    Simulator[Python Simulator
(OSRM)]
    Backend[Node.js Backend
Express + Socket.io]
    Redis[(Redis
Geospatial + Cache)]
    Postgres[(PostgreSQL
Transactional DB)]
    Frontend[React + Leaflet
Live Map UI]

    Simulator -->|20Hz Location Updates| Backend
    Backend -->|Pipelined Writes| Redis
    Backend -->|Order Persistence| Postgres
    Redis -->|Geo Queries| Backend
    Backend -->|WebSockets| Frontend
```

---

## 🔄 Data Flow Explanation

### 1️⃣ Simulation Layer (Python)
- Autonomous agents fetch routes from **OSRM**
- Generate realistic road-following paths
- Push **batched GPS updates (~20Hz)** to backend

### 2️⃣ Hot Path — Real-Time Streaming
- Node.js ingests driver locations
- Writes directly to **Redis GeoSets**
- Broadcasts updates via **Socket.io**
- Enables **sub-second live tracking**

### 3️⃣ Cold Path — Transactional Safety
- Orders trigger **GEORADIUS** lookup in Redis
- Nearest `IDLE` driver is locked
- Order is persisted in **PostgreSQL**
- Guarantees durability & consistency

---

## 💾 Data Storage Strategy

### 🧊 PostgreSQL — Cold / Critical Data
Used for data that **must never be lost**.

| Field | Purpose |
|-----|--------|
| Orders | Delivery lifecycle |
| Drivers | Assignment history |
| Customers | Transactional records |

Example:
| id | customer | item | status | driver |
|----|---------|------|--------|--------|
| 101 | Alice | Laptop | DELIVERED | driver_5 |

Accessible via **pgAdmin** at `http://localhost:5050`

---

### 🔥 Redis — Hot / Ephemeral Data

**Drivers GeoSet**
```bash
GEORADIUS drivers -0.12 51.50 5 km ASC WITHDIST
```

**Driver Status Hash**
```json
{
  "driver_5": "ASSIGNED",
  "driver_12": "IDLE"
}
```

Optimized for:
- High-frequency writes
- Spatial queries
- Zero disk I/O latency

---

## ✨ Key Engineering Highlights

- **Real-Time Geospatial Tracking**
  - Redis + Socket.io
  - Sub-second updates

- **Smart Dispatching Engine**
  - Nearest-driver assignment using GEO queries

- **Smooth Client Animation**
  - Drift interpolation converts 1Hz ticks → 60 FPS

- **Realistic Mobility Simulation**
  - OSRM-based road geometry

- **Fully Containerized**
  - One-command Docker setup

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Leaflet
- Socket.io-client

**Backend**
- Node.js
- Express
- Socket.io

**Databases**
- Redis (Geospatial, Cache)
- PostgreSQL (Sequelize ORM)

**Simulation**
- Python
- OSRM
- Polyline

**DevOps**
- Docker
- Docker Compose

---

## 🚀 Installation & Setup

### Prerequisites
- Docker
- Docker Compose

### Quick Start
```bash
git clone https://github.com/yourusername/logistics-simulator.git
cd logistics-simulator
docker-compose up --build
```

### Run Simulator
```bash
cd simulator
pip install -r requirements.txt
python main.py
```

---

## 🌐 Access Points

- Frontend: http://localhost:3000
- pgAdmin: http://localhost:5050  
  - Email: admin@admin.com  
  - Password: admin

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|------|---------|-------------|
| GET | /api/warehouses | List warehouses |
| POST | /api/driver-locations | Batch GPS updates |
| POST | /api/orders | Create order |
| POST | /api/orders/finish | Complete delivery |

---

## 🔮 Future Enhancements

- ETA prediction using OSRM duration
- Heatmap-based demand visualization
- Vehicle-type differentiation (Scooter vs Van)
- Load-balancing with Redis Streams

---

## 📄 License
MIT License
