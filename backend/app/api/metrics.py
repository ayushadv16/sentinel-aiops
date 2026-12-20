from fastapi import APIRouter
from backend.app.services.prometheus_service import query_prometheus
router = APIRouter()


@router.get("/cpu")
def cpu():

    query = """
100 - (avg by(instance)
(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)
"""

    return query_prometheus(query)


@router.get("/memory")
def memory():

    query = """
(node_memory_MemTotal_bytes-node_memory_MemAvailable_bytes)
/ node_memory_MemTotal_bytes *100
"""

    return query_prometheus(query)


@router.get("/disk")
def disk():

    query = """
100-(node_filesystem_avail_bytes/node_filesystem_size_bytes*100)
"""

    return query_prometheus(query)