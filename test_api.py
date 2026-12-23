import os, tempfile
from pathlib import Path
from fastapi.testclient import TestClient

tmp = tempfile.TemporaryDirectory()
os.environ.update(
    CRM_DB=str(Path(tmp.name) / "isolated.db"),
    CRM_ACCOUNTS='{"a":"north","b":"south"}',
    CRM_MODEL_KEY="",
)
from main import app


def test_workspaces():
    c = TestClient(app)
    a = {"Authorization": "Bearer a"}
    b = {"Authorization": "Bearer b"}
    assert c.get("/api/data").status_code == 401
    record = {"name": "Test", "date": "2026-01-01"}

    def save(k, **kw):
        response = c.post("/api/" + k, json={**record, **kw}, headers=a)
        assert response.status_code == 200, response.text
        return response.json()["id"]

    customer = save("clients")
    assert c.get("/api/data", headers=b).json()["clients"] == []
    assert (
        c.post("/api/mail", json={**record, "client": customer}, headers=b).status_code
        == 404
    )
    mail = save("mail", client=customer, note="quote 300 pcs FT-100 FOB")
    assert c.get("/api/data", headers=a).json()["mail"][0]["extraction"][
        "should_create_opportunity"
    ]
    new = dict(client=customer, amount=100, stage="需求确认", source=mail)
    deal = save("deals", **new)
    assert c.post("/api/deals", json={**record, **new}, headers=a).status_code == 409
    assert len(c.get("/api/data", headers=a).json()["deals"]) == 1
    assert (
        c.post(f"/api/v1/ai/opportunities/{deal}/diagnose", headers=b).status_code
        == 404
    )
    assert c.delete(f"/api/clients/{customer}", headers=a).status_code == 409
    assert c.delete(f"/api/deals/{deal}", headers=a).status_code == 200
    assert c.get("/api/data", headers=a).json()["mail"][0]["status"] == "待处理"
    save("products", sku="FT-100", note="PRIVATE-MOQ")
    for headers in [a, b]:
        r = c.post("/api/v1/ai/compose/reply", json={"text": "FT-100"}, headers=headers)
        import json

        text = "".join(
            json.loads(line[6:])["delta"] for line in r.text.splitlines() if line
        )
        assert ("PRIVATE-MOQ" in text) == (headers == a)
        assert "待业务员补充" in text
