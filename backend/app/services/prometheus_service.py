import requests

PROMETHEUS_URL = "http://localhost:9090"


def query_prometheus(query: str):
    try:
        response = requests.get(
            f"{PROMETHEUS_URL}/api/v1/query",
            params={"query": query},
            timeout=5,
        )

        response.raise_for_status()

        return response.json()

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }