import os, tempfile
from fastapi.testclient import TestClient
from app import main

def setup_function():
    global tmp
    tmp = tempfile.NamedTemporaryFile(delete=False)
    main.DB_PATH = tmp.name
    main.init_db()

def test_health():
    c=TestClient(main.app)
    h=c.get("/api/health").json()
    assert h["status"]=="ok" and h["app"]=="HisaabSaathi"

def test_employer_and_attendance():
    c=TestClient(main.app)
    e=c.post("/api/employers",json={"name":"Priya","monthly_salary":3000})
    assert e.status_code==200
    r=c.post("/api/voice",json={"text":"இன்று Priya வீட்டில் வேலை செய்தேன்"})
    assert r.json()["action"]=="attendance"
    assert c.get("/api/summary").json()["attendance_total"]==1

def test_advance_and_pending():
    c=TestClient(main.app)
    c.post("/api/employers",json={"name":"Priya","monthly_salary":3000})
    r=c.post("/api/voice",json={"text":"Priya 500 ரூபாய் முன்பணம் வாங்கினேன்"})
    assert r.json()["action"]=="advance"
    assert c.get("/api/summary").json()["pending_total"]==2500

def test_frontend_and_manual_entries():
    c=TestClient(main.app)
    html=c.get("/")
    assert html.status_code==200
    assert 'lang="ta"' in html.text
    assert 'id="entryDialog"' in html.text
    assert c.get("/static/app.js").status_code==200
    assert c.get("/static/style.css").status_code==200

    e=c.post("/api/employers",json={"name":"Kavitha","monthly_salary":4000})
    assert e.status_code==200
    emp_id=e.json()["id"]
    assert len(c.get("/api/employers").json())==1

    att=c.post("/api/entries",json={"employer_id":emp_id,"entry_type":"attendance","amount":0,"note":"விரைவு வருகை"})
    assert att.status_code==200 and att.json()["ok"] is True

    pay=c.post("/api/entries",json={"employer_id":emp_id,"entry_type":"payment","amount":1500,"note":"பகுதி சம்பளம்"})
    assert pay.status_code==200 and pay.json()["ok"] is True

    summary=c.get("/api/summary").json()
    assert summary["attendance_total"]==1
    assert summary["pending_total"]==2500

def test_voice_preview_confirm_and_history():
    c=TestClient(main.app)
    emp=c.post("/api/employers",json={"name":"பிரியா","monthly_salary":3000}).json()

    # Preview attendance must NOT write to DB
    prev_att=c.post("/api/voice/preview",json={"text":"இன்று பிரியா வீட்டில் வேலை செய்தேன்"})
    assert prev_att.status_code==200
    p1=prev_att.json()
    assert p1["ok"] is True and p1["action"]=="attendance" and p1["requires_confirmation"] is True
    assert c.get("/api/entries").json()==[]

    # Confirm attendance writes to DB
    conf_att=c.post("/api/voice/confirm",json={
        "action":p1["action"],"employer_id":p1["employer_id"],
        "amount":p1["amount"],"entry_date":p1["entry_date"],"note":p1["note"],
        "request_id":"req-att-1"
    })
    assert conf_att.status_code==200 and conf_att.json()["ok"] is True

    # Duplicate request_id is rejected
    dup=c.post("/api/voice/confirm",json={
        "action":p1["action"],"employer_id":p1["employer_id"],
        "amount":p1["amount"],"entry_date":p1["entry_date"],"note":p1["note"],
        "request_id":"req-att-1"
    })
    assert dup.status_code==409

    # Preview & confirm advance
    prev_adv=c.post("/api/voice/preview",json={"text":"பிரியா 500 ரூபாய் முன்பணம் வாங்கினேன்"})
    p2=prev_adv.json()
    assert p2["ok"] is True and p2["action"]=="advance" and p2["amount"]==500
    assert len(c.get("/api/entries").json())==1

    conf_adv=c.post("/api/voice/confirm",json={
        "action":p2["action"],"employer_id":p2["employer_id"],
        "amount":p2["amount"],"entry_date":p2["entry_date"],"note":p2["note"],
        "request_id":"req-adv-1"
    })
    assert conf_adv.status_code==200

    # Salary and pending queries
    q1=c.post("/api/voice/preview",json={"text":"இந்த மாதம் எவ்வளவு சம்பளம் வரும்?"}).json()
    q2=c.post("/api/voice/preview",json={"text":"எனக்கு எவ்வளவு பணம் பாக்கி உள்ளது?"}).json()
    assert q1["ok"] is True and q1["action"]=="summary" and q1["pending_total"]==2500
    assert q2["ok"] is True and q2["action"]=="summary" and q2["pending_total"]==2500

    # Summary metrics remain separate
    s=c.get("/api/summary").json()
    assert s["monthly_income_total"]==3000
    assert s["advances_total"]==500
    assert s["payments_total"]==0
    assert s["pending_total"]==2500
    assert s["attendance_total"]==1

    # Transaction history returns both entries
    entries=c.get("/api/entries").json()
    assert len(entries)==2
    assert entries[0]["employer"]=="பிரியா"

def test_validation_guards():
    c=TestClient(main.app)
    assert c.post("/api/employers",json={"name":"   ","monthly_salary":1000}).status_code==422
    emp=c.post("/api/employers",json={"name":"Meena","monthly_salary":2000}).json()
    assert c.post("/api/entries",json={"employer_id":emp["id"],"entry_type":"advance","amount":0}).status_code==400
    assert c.post("/api/entries",json={"employer_id":emp["id"],"entry_type":"payment","amount":100,"entry_date":"not-a-date"}).status_code==422

def test_english_voice_commands():
    c=TestClient(main.app)
    c.post("/api/employers",json={"name":"Priya","monthly_salary":3500})

    p_att=c.post("/api/voice/preview",json={"text":"Worked at Priya house today","lang":"en"}).json()
    assert p_att["ok"] is True and p_att["action"]=="attendance"
    assert "Priya" in p_att["preview_text"]

    p_adv=c.post("/api/voice/preview",json={"text":"Took 500 rupees advance from Priya","lang":"en"}).json()
    assert p_adv["ok"] is True and p_adv["action"]=="advance" and p_adv["amount"]==500
    conf=c.post("/api/voice/confirm",json={
        "action":p_adv["action"],"employer_id":p_adv["employer_id"],
        "amount":p_adv["amount"],"entry_date":p_adv["entry_date"],
        "note":p_adv["note"],"request_id":"en-adv-1","lang":"en"
    }).json()
    assert conf["ok"] is True and "saved successfully" in conf["reply"]

    q=c.post("/api/voice/preview",json={"text":"How much pending balance?","lang":"en"}).json()
    assert q["ok"] is True and q["action"]=="summary" and q["pending_total"]==3000
