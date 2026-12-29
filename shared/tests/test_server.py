"""AppServer must refuse requests coming from other websites. Run with pytest."""

import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from shared.app.server import AppServer  # noqa: E402

BASE = "http://127.0.0.1:7862"


def _server(host="127.0.0.1"):
    calls = []
    server = AppServer("test", lambda: {"present": True}, host=host)
    server.register_command("start", lambda body: calls.append(body) or {"queued": "start"})
    return server, calls


def test_same_origin_and_non_browser_clients_work():
    server, calls = _server()
    client = TestClient(server.api, base_url=BASE)
    assert client.get("/api/state").json() == {"present": True}
    assert client.post("/api/cmd/start", json={"a": 1}).status_code == 200
    assert client.post("/api/cmd/start", json={}, headers={"Origin": BASE}).status_code == 200
    assert calls == [{"a": 1}, {}]
    with client.websocket_connect(f"{BASE.replace('http', 'ws')}/ws", headers={"Origin": BASE}) as ws:
        assert ws.receive_json() == {"present": True}


@pytest.mark.parametrize("origin", ["https://evil.example", "http://127.0.0.1:9999", "null", "http://["])
def test_other_origins_are_refused(origin):
    server, calls = _server()
    client = TestClient(server.api, base_url=BASE)
    assert client.post("/api/cmd/start", headers={"Origin": origin}).status_code == 403
    assert calls == []
    with pytest.raises(WebSocketDisconnect):
        with client.websocket_connect(f"{BASE.replace('http', 'ws')}/ws", headers={"Origin": origin}):
            pass


def test_dns_rebinding_host_is_refused_on_loopback():
    rebind = "http://evil.example:7862"
    server, calls = _server()
    client = TestClient(server.api, base_url=rebind)
    assert client.post("/api/cmd/start", headers={"Origin": rebind}).status_code == 403
    assert calls == []


def test_lan_bind_accepts_its_own_hostname():
    lan = "http://reachy.local:7862"
    server, _ = _server(host="0.0.0.0")
    client = TestClient(server.api, base_url=lan)
    assert client.get("/api/state", headers={"Origin": lan}).status_code == 200
