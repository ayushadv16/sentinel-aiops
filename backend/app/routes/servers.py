from fastapi import APIRouter

from backend.app.services.servers_service import get_servers

router = APIRouter()

@router.get("/servers")
def servers():
    return get_servers()