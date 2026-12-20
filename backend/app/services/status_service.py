import os
import socket
import requests


def check_port(host: str, port: int):
    try:
        sock = socket.create_connection((host, port), timeout=1)
        sock.close()
        return True
    except Exception:
        return False


def get_status():

    backend = {
        "name": "Backend API",
        "status": "Online",
        "healthy": True,
        "port": 8000,
    }

    prometheus = check_port("localhost", 9090)

    grafana = check_port("localhost", 3000)

    groq = bool(os.getenv("GROQ_API_KEY"))

    return {
        "backend": backend,

        "prometheus": {
            "name": "Prometheus",
            "status": "Running" if prometheus else "Offline",
            "healthy": prometheus,
            "port": 9090,
        },

        "grafana": {
            "name": "Grafana",
            "status": "Running" if grafana else "Offline",
            "healthy": grafana,
            "port": 3000,
        },

        "groq": {
            "name": "Groq AI",
            "status": "Connected" if groq else "Disconnected",
            "healthy": groq,
        },
    }