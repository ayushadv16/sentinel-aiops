from fastapi import APIRouter

from backend.app.models.chat import ChatRequest
from backend.app.services.ai_service import get_metrics
from backend.app.services.grok_service import (
    analyze_metrics,
    chat_with_ai,
)

router = APIRouter()


# ----------------------------
# AI Infrastructure Analysis
# ----------------------------

@router.get("/analyze")
def analyze():
    try:
        metrics = get_metrics()

        analysis = analyze_metrics(metrics)

        return {
            "metrics": metrics,
            "analysis": analysis,
        }

    except Exception as e:
        return {
            "error": str(e),
            "type": str(type(e)),
        }


# ----------------------------
# AI Chat Assistant
# ----------------------------

@router.post("/chat")
def chat(request: ChatRequest):
    try:
        metrics = get_metrics()

        answer = chat_with_ai(
            request.message,
            metrics,
        )

        return {
            "reply": answer
        }

    except Exception as e:
        return {
            "error": str(e),
            "type": str(type(e)),
        }