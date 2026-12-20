import requests


def check_node_exporter(url: str) -> bool:
    try:
        response = requests.get(url, timeout=2)
        return response.status_code == 200
    except Exception:
        return False


def get_servers():

    windows_online = check_node_exporter(
        "http://localhost:9100/metrics"
    )

    ec2_online = check_node_exporter(
        "http://13.201.43.255:9100/metrics"
    )

    return [

        {
            "id": 1,
            "name": "Windows Laptop",
            "role": "Development",
            "os": "Windows 11",
            "status": "online" if windows_online else "offline",
            "type": "local",
            "ip": "127.0.0.1",
            "monitoring": "Node Exporter"
        },

        {
            "id": 2,
            "name": "AWS EC2",
            "role": "Monitoring",
            "os": "Amazon Linux 2023",
            "status": "online" if ec2_online else "offline",
            "type": "ec2",
            "ip": "<EC2_PUBLIC_IP>",
            "monitoring": "Node Exporter"
        }

    ]