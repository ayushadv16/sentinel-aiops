from dotenv import load_dotenv

load_dotenv("backend/.env")

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api import metrics
from backend.app.api import ai
from backend.app.routes.status import router as status_router
from backend.app.routes.servers import router as servers_router


app = FastAPI(
    title="Sentinel AIOps",
    version="1.0"
)
app.include_router(
    servers_router,
    tags=["Servers"],
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    metrics.router,
    prefix="/metrics",
    tags=["Metrics"],
)

app.include_router(
    ai.router,
    prefix="/ai",
    tags=["AI"],
)

app.include_router(
    status_router,
    tags=["Status"],
)

@app.get("/")
def root():
    return {
        "message": "Sentinel AIOps Running 🚀"
    }