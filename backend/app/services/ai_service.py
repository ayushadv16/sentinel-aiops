from backend.app.services.prometheus_service import query_prometheus
from backend.app.services.servers_service import get_servers


def get_value(response):
    try:
        return float(response["data"]["result"][0]["value"][1])
    except (KeyError, IndexError, TypeError):
        return 0.0


def get_metrics():

    cpu = query_prometheus("""
100 - (avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)
""")

    memory = query_prometheus("""
100 * (1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes))
""")

    disk = query_prometheus("""
100 * (
1 -
(
node_filesystem_avail_bytes /
node_filesystem_size_bytes
)
)
""")

    servers = get_servers()

    return {
        "cpu": get_value(cpu),
        "memory": get_value(memory),
        "disk": get_value(disk),
        "servers": servers,
    }