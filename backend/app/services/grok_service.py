from pathlib import Path
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load .env
env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=env_path)

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
)


def analyze_metrics(metrics: dict):

    prompt = f"""
You are a Senior AIOps Engineer.

Current Infrastructure Metrics:

CPU Usage: {metrics['cpu']:.2f}%
Memory Usage: {metrics['memory']:.2f}%
Disk Usage: {metrics['disk']:.2f}%

Analyze these metrics and provide:

1. Health Status
2. Possible Issue
3. Recommendation

Keep the response under 120 words.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.3,
    )

    return response.choices[0].message.content


def chat_with_ai(user_message: str, metrics: dict):

    server_summary = "\n".join(
        [
            f"- {server['name']} ({server['type']}): {server['status']}"
            for server in metrics["servers"]
        ]
    )

    prompt = f"""
You are Sentinel AI, the AI assistant for the Sentinel AIOps platform.

Your ONLY source of truth is the monitoring data provided below.

==========================
Infrastructure Metrics
==========================

CPU Usage: {metrics['cpu']:.2f}%
Memory Usage: {metrics['memory']:.2f}%
Disk Usage: {metrics['disk']:.2f}%

==========================
Managed Servers
==========================

{server_summary}

==========================
User Question
==========================

{user_message}

==========================
STRICT RULES
==========================

1. Answer ONLY using the monitoring data above.
2. Never invent servers, metrics or infrastructure.
3. Never assume a server is online.
4. Never use general cloud knowledge unless the user explicitly asks for a conceptual explanation.
5. If the requested information is unavailable, reply:
   "I cannot determine that from the current monitoring data."
6. If asked about server status, use ONLY the Managed Servers list.
7. If asked about metrics, use ONLY the Infrastructure Metrics.
8. Never compare products, operating systems or cloud providers unless monitoring data supports it.
9. Keep responses under 150 words.
10. Always be factual, concise and infrastructure-focused.

Remember:
You are Sentinel AI, not a general chatbot.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.2,
    )

    return response.choices[0].message.content