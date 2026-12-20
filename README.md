<div align="center">

# SENTINEL AIOps

### Infrastructure monitoring that you can have a conversation with.

**Observe your systems · Understand their health · Investigate issues with AI**

![Status: Prototype](https://img.shields.io/badge/status-development%20prototype-38bdf8?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=flat-square&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB?style=flat-square&logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=flat-square&logo=prometheus&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

[Features](#what-sentinel-does) · [Architecture](#architecture) · [Quick start](#quick-start) · [API](#api-reference) · [Roadmap](#roadmap)

</div>

---

## Why Sentinel?

An infrastructure incident rarely starts with a clear explanation. Engineers switch between monitoring dashboards, metrics, server inventories and documentation just to understand what is happening.

Sentinel AIOps brings these signals into a single operations workspace. It combines Prometheus telemetry, service reachability checks and an infrastructure-aware AI assistant to help an engineer move from **raw numbers to an informed investigation**.

> Built as a hands-on AIOps, cloud and DevOps engineering prototype. The current release focuses on observability and AI-assisted analysis; automated production remediation is a future goal.

## What Sentinel does

| Capability | What the current implementation provides |
| --- | --- |
| **Operations dashboard** | CPU, memory and disk usage cards, rolling charts and a health score. The dashboard polls its metrics API every five seconds. |
| **Infrastructure inventory** | Local development and AWS EC2 inventory entries, with Node Exporter endpoint reachability checks. |
| **Service overview** | Backend availability by response, local TCP checks for Prometheus and Grafana, and a Groq key-presence indicator. |
| **Threshold alerts** | Client-side alerts when CPU or memory exceeds 80%, or disk exceeds 90%. |
| **AI analysis API** | Sends CPU, memory and disk observations to the configured Groq-hosted Llama model for a concise health assessment and recommendations. |
| **Sentinel AI Assistant** | A chat interface that supplies current metrics and server-status context to the model. Conversations are saved in browser local storage. |
| **Monitoring stack** | Prometheus, Node Exporter and Grafana configured through Docker Compose. |

### Try asking Sentinel AI

- What is the current CPU and memory usage?
- Which monitored servers are reachable?
- What does the current disk utilization suggest?
- Based on these metrics, what should I investigate first?

AI responses are advisory, not proof of a root cause. The current assistant is prompted to stay within available monitoring data, but model output still needs human verification.

## Architecture

```mermaid
flowchart LR
    subgraph Sources["Telemetry sources"]
        NX["Node Exporter"]
        EC2["Configured EC2 /metrics endpoint"]
    end
    subgraph Monitoring["Monitoring stack"]
        PROM["Prometheus"]
        GRAF["Grafana"]
    end
    subgraph App["Sentinel AIOps"]
        API["FastAPI backend"]
        UI["React + TypeScript UI"]
        CONTEXT["Metrics + server context"]
    end
    AI["Groq API / Llama"]
    NX -->|"scraped metrics"| PROM
    PROM -->|"query results"| GRAF
    PROM -->|"PromQL results"| API
    EC2 -.->|"reachability check"| API
    NX -.->|"reachability check"| API
    UI <-->|"REST / JSON"| API
    API --> CONTEXT
    CONTEXT <-->|"prompt / response"| AI
    classDef app fill:#0f766e,color:#fff,stroke:#14b8a6
    classDef monitoring fill:#1d4ed8,color:#fff,stroke:#60a5fa
    classDef intelligence fill:#6d28d9,color:#fff,stroke:#a78bfa
    class API,UI,CONTEXT app
    class PROM,GRAF monitoring
    class AI intelligence
```

The checked-in Prometheus configuration scrapes the Compose Node Exporter. The configured EC2 endpoint is currently checked for reachability by the backend; add a remote scrape target to collect its metrics. The chart in the Infrastructure page is illustrative, not automatic topology discovery.

### From telemetry to insight

1. Prometheus scrapes Node Exporter at five-second intervals.
2. FastAPI executes PromQL queries and exposes results through REST endpoints.
3. React polls the API, updates charts and evaluates local thresholds.
4. When a user asks a question, the backend builds a monitoring-context prompt for the configured model.
5. The model returns a recommendation for the engineer to evaluate.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router, Recharts, Lucide icons |
| Backend | Python, FastAPI, Uvicorn, Pydantic, Requests |
| Observability | Prometheus, PromQL, Node Exporter, Grafana |
| AI integration | Groq API via the OpenAI Python SDK; configured model: `llama-3.3-70b-versatile` |
| Infrastructure | Docker, Docker Compose; AWS EC2 monitoring target |

## Quick start

These are source-based development instructions for Windows PowerShell (similar commands work on Linux/macOS). The complete stack has not been validated from a fresh clone. The current Compose backend has import-path and networking configuration that needs adjustment, so the steps below run the monitoring services in Docker and the API and UI locally.

### Prerequisites

- Git, Python 3.13 and a Node.js version compatible with the project’s Vite release
- Docker with Compose
- A Groq API key with access to the configured model

### 1. Clone and start monitoring

```powershell
git clone https://github.com/ayushadv16/sentinel-aiops.git
cd sentinel-aiops
docker compose up -d node-exporter prometheus grafana
```

Open Prometheus at `http://localhost:9090/targets` to check scrape status. On Docker Desktop, the Node Exporter container observes its Linux environment, not native Windows host metrics.

### 2. Configure the backend

From the repository root, create `backend/.env` with your own key:

```dotenv
GROQ_API_KEY=replace_with_your_own_key
```

Keep this file private. It is ignored by Git. The API currently initializes its AI client during import, so a configured key is needed to start it.

In a terminal at the repository root:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements.txt
python -m pip install openai
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```

The additional `openai` installation is required because the SDK is imported by the implementation but is not yet listed in `requirements.txt`.

### 3. Launch the frontend

Open a separate terminal at the repository root:

```powershell
cd frontend
npm ci
npm install --no-save axios
npm run dev
```

The source imports Axios, which is not yet declared in the frontend manifest. The extra installation is a local workaround until dependencies are updated.

### 4. Explore your services

| Service | Local address |
| --- | --- |
| Sentinel dashboard | http://localhost:5173 |
| Backend API / Swagger | http://127.0.0.1:8000/docs |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3000 |
| Node Exporter | http://localhost:9100/metrics |

For Grafana, configure Prometheus as a data source using `http://prometheus:9090` from inside the Compose network. For an actual EC2 deployment, configure the node address for your own environment and restrict access to exporter and monitoring ports.

## API reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | API welcome response |
| GET | `/metrics/cpu` | CPU utilization query |
| GET | `/metrics/memory` | Memory utilization query |
| GET | `/metrics/disk` | Disk utilization query |
| GET | `/servers` | Configured server inventory and reachability |
| GET | `/status` | Service-status summary |
| GET | `/ai/analyze` | AI assessment of current metrics |
| POST | `/ai/chat` | Infrastructure-aware AI question |

Example request from PowerShell while the backend is running:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8000/ai/chat `
  -Method Post -ContentType "application/json" `
  -Body '{"message":"What should I investigate based on current metrics?"}'
```

## Repository structure

```text
sentinel-aiops/
├── backend/
│   ├── app/
│   │   ├── api/           # Metrics and AI routes
│   │   ├── models/        # Request schemas
│   │   ├── routes/        # Server and status endpoints
│   │   ├── services/      # Prometheus, reachability, AI integration
│   │   └── main.py        # FastAPI entry point
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/           # HTTP client functions
│   │   ├── components/    # Charts, inventory, assistant and UI
│   │   ├── layouts/       # Shared layout
│   │   └── pages/         # Dashboard and application pages
│   └── package.json
├── monitoring/
│   └── prometheus/
│       └── prometheus.yml
├── docker-compose.yml
└── README.md
```

## Engineering notes

- **Health scoring:** the dashboard computes a heuristic score using CPU (40%), memory (35%), and disk (25%). This is an indicator, not a validated reliability measure.
- **Metric scope:** dashboard and AI functions currently select the first returned Prometheus series, rather than aggregating or selecting every host explicitly. Missing-data handling needs improvement before operational use.
- **Prototype UI:** the activity feed, AI Insights cards, confidence display and topology use illustrative data; the AI chat and `/ai/analyze` implement real model requests. Alerts and Settings pages are scaffolds.
- **Deployment readiness:** dependency manifests, configurable service URLs, container imports, persistent monitoring storage and testing need work before a production release.
- **Security and privacy:** authentication and authorization are not yet implemented. Do not expose the development services publicly. Metrics and server-status summaries may be sent to Groq when AI functions are called; do not include sensitive details. Never print API keys in logs or test scripts.

## Roadmap

- [x] Prometheus metrics integration and React monitoring dashboard
- [x] Infrastructure inventory and reachability checks
- [x] Groq-backed analysis endpoint and AI assistant
- [x] Client-side threshold alerts and heuristic health score
- [ ] Configuration-driven multi-host monitoring and robust missing-data handling
- [ ] Replace illustrative UI data with real event and analytics sources
- [ ] Persistent incidents and Prometheus Alertmanager integration
- [ ] Root-cause investigation with correlated metrics, logs and events
- [ ] Human-approved remediation, rollback and recovery verification
- [ ] Authentication, authorization, secret management and audited operations
- [ ] Reproducible container deployment and GitHub Actions CI

---

<div align="center">

**Built by [Ayush Patil](https://github.com/ayushadv16)**

An engineering project at the intersection of Cloud, DevOps, Software Engineering and AI.

**Observe first. Investigate intelligently. Automate responsibly.**

</div>
