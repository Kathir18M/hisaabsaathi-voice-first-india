from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator
from pathlib import Path
from datetime import date, datetime, timezone
import sqlite3, re, os

BASE = Path(__file__).resolve().parent
DB_PATH = os.getenv("DB_PATH", str(BASE / "hisaabsaathi.db"))
app = FastAPI(title="HisaabSaathi API", version="1.2.0")

def db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def init_db():
    with db() as con:
        con.executescript("""
        CREATE TABLE IF NOT EXISTS employers(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL UNIQUE,
          monthly_salary REAL NOT NULL CHECK(monthly_salary >= 0),
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS entries(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          employer_id INTEGER NOT NULL,
          entry_type TEXT NOT NULL CHECK(entry_type IN ('attendance','advance','payment')),
          amount REAL NOT NULL DEFAULT 0,
          entry_date TEXT NOT NULL,
          note TEXT DEFAULT '',
          created_at TEXT NOT NULL,
          FOREIGN KEY(employer_id) REFERENCES employers(id)
        );
        CREATE TABLE IF NOT EXISTS request_dedup(
          request_id TEXT PRIMARY KEY,
          created_at TEXT NOT NULL
        );
        """)
init_db()

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()

def validate_iso_date(value: str | None) -> str | None:
    if value is None or value == "":
        return None
    try:
        date.fromisoformat(value)
    except ValueError:
        raise ValueError("Invalid date format, expected YYYY-MM-DD")
    return value

class EmployerIn(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    monthly_salary: float = Field(ge=0)

    @field_validator("name")
    @classmethod
    def check_name(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Employer name cannot be empty")
        return cleaned

class VoiceIn(BaseModel):
    text: str = Field(min_length=1, max_length=500)
    lang: str = Field(default="ta")

    @field_validator("text")
    @classmethod
    def check_text(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Voice text cannot be empty")
        return cleaned

class VoiceConfirmIn(BaseModel):
    action: str
    employer_id: int | None = None
    amount: float = Field(default=0, ge=0)
    entry_date: str | None = None
    note: str = Field(default="", max_length=200)
    request_id: str | None = Field(default=None, max_length=80)
    lang: str = Field(default="ta")

    @field_validator("entry_date")
    @classmethod
    def check_date(cls, v: str | None) -> str | None:
        return validate_iso_date(v)

class EntryIn(BaseModel):
    employer_id: int
    entry_type: str
    amount: float = Field(default=0, ge=0)
    entry_date: str | None = None
    note: str = Field(default="", max_length=200)
    request_id: str | None = Field(default=None, max_length=80)

    @field_validator("entry_date")
    @classmethod
    def check_date(cls, v: str | None) -> str | None:
        return validate_iso_date(v)

def tamil_number(text):
    words = {"நூறு":100, "இருநூறு":200, "முந்நூறு":300, "நானூறு":400,
             "ஐநூறு":500, "அறுநூறு":600, "எழுநூறு":700, "எண்ணூறு":800,
             "தொள்ளாயிரம்":900, "ஆயிரம்":1000}
    for word, value in words.items():
        if word in text:
            return value
    m = re.search(r'(\d+(?:\.\d+)?)', text)
    return float(m.group(1)) if m else None

def get_employers():
    with db() as con:
        return [dict(r) for r in con.execute("SELECT * FROM employers ORDER BY name")]

def insert_entry(employer_id, entry_type, amount=0, entry_date=None, note="", request_id=None):
    if entry_type in ("advance", "payment") and amount <= 0:
        raise HTTPException(400, "தொகை 0-ஐ விட அதிகமாக இருக்க வேண்டும்")
    with db() as con:
        if not con.execute("SELECT id FROM employers WHERE id=?", (employer_id,)).fetchone():
            raise HTTPException(404, "Employer not found")
        if request_id:
            existing = con.execute(
                "SELECT request_id FROM request_dedup WHERE request_id=?", (request_id,)
            ).fetchone()
            if existing:
                raise HTTPException(409, "இந்தப் பதிவு ஏற்கனவே சேமிக்கப்பட்டது")
            con.execute(
                "INSERT INTO request_dedup(request_id, created_at) VALUES(?,?)",
                (request_id, utc_now_iso()),
            )
        con.execute("""INSERT INTO entries(employer_id,entry_type,amount,entry_date,note,created_at)
                       VALUES(?,?,?,?,?,?)""",
                    (employer_id, entry_type, amount, entry_date or date.today().isoformat(),
                     note.strip(), utc_now_iso()))
    return {"ok": True, "message": "பதிவு வெற்றிகரமாக சேமிக்கப்பட்டது"}

def summary():
    today = date.today()
    month = today.strftime("%Y-%m")
    result = []
    with db() as con:
        employers = con.execute("SELECT * FROM employers ORDER BY name").fetchall()
        for e in employers:
            rows = con.execute("""SELECT entry_type, COUNT(*) AS n, COALESCE(SUM(amount),0) AS total
                                  FROM entries WHERE employer_id=? AND substr(entry_date,1,7)=?
                                  GROUP BY entry_type""", (e["id"], month)).fetchall()
            stats = {r["entry_type"]: dict(r) for r in rows}
            attendance = stats.get("attendance", {}).get("n", 0)
            advances = stats.get("advance", {}).get("total", 0)
            payments = stats.get("payment", {}).get("total", 0)
            # Monthly salary is a fixed agreed amount. Attendance is shown separately;
            # deductions are never inferred by this prototype.
            expected = e["monthly_salary"]
            result.append({
                "employer_id": e["id"], "employer": e["name"],
                "monthly_salary": expected, "attendance_days": attendance,
                "advances": advances, "payments_received": payments,
                "pending": max(0, expected - advances - payments)
            })
    return result

def interpret_command(text, lang="ta"):
    t = text.strip()
    tl = t.lower()
    is_en = (lang == "en")
    employers = get_employers()
    if not employers:
        return {
            "ok": False,
            "needs_setup": True,
            "reply": "Please add an employer name and monthly salary first."
            if is_en
            else "முதலில் முதலாளியின் பெயர் மற்றும் மாத சம்பளத்தை சேர்க்கவும்.",
        }
    selected = next((e for e in employers if e["name"].lower() in tl), None)
    # If only one employer exists, it is a safe default; otherwise ask user to specify.
    if selected is None and len(employers) == 1:
        selected = employers[0]
    today_str = date.today().isoformat()

    if any(k in t for k in ["வேலை செய்தேன்", "வேலைக்கு சென்றேன்", "வந்தேன்"]) or any(
        k in tl for k in ["worked", "work", "attendance", "present"]
    ):
        if not selected:
            return {
                "ok": False,
                "reply": "Which house did you work at? Please include the employer's name."
                if is_en
                else "எந்த வீட்டில் வேலை செய்தீர்கள்? முதலாளியின் பெயரைச் சொல்லுங்கள்.",
            }
        return {
            "ok": True,
            "action": "attendance",
            "requires_confirmation": True,
            "employer_id": selected["id"],
            "employer": selected["name"],
            "amount": 0,
            "entry_date": today_str,
            "note": t,
            "preview_text": f'Attendance at {selected["name"]} ({today_str})'
            if is_en
            else f'{selected["name"]} வீட்டில் இன்றைய வருகை ({today_str})',
            "reply": f'Today\'s attendance recorded for {selected["name"]}.'
            if is_en
            else f'{selected["name"]} வீட்டில் இன்றைய வருகை பதிவு செய்யப்பட்டது.',
        }

    if any(k in t for k in ["முன்பணம்", "அட்வான்ஸ்"]) or any(
        k in tl for k in ["advance", "borrowed"]
    ):
        amount = tamil_number(t)
        if amount is None or amount <= 0:
            return {
                "ok": False,
                "reply": "Please repeat the advance amount. Example: 500 rupees advance."
                if is_en
                else "முன்பணத் தொகையை மீண்டும் சொல்லுங்கள். உதாரணம்: 500 ரூபாய் முன்பணம்.",
            }
        if not selected:
            return {
                "ok": False,
                "reply": "Which employer did you take the advance from? Please include their name."
                if is_en
                else "எந்த முதலாளியிடமிருந்து முன்பணம் பெற்றீர்கள்? பெயரைச் சொல்லுங்கள்.",
            }
        return {
            "ok": True,
            "action": "advance",
            "requires_confirmation": True,
            "employer_id": selected["id"],
            "employer": selected["name"],
            "amount": amount,
            "entry_date": today_str,
            "note": t,
            "preview_text": f'{selected["name"]} — ₹{amount:g} advance ({today_str})'
            if is_en
            else f'{selected["name"]} — ₹{amount:g} முன்பணம் ({today_str})',
            "reply": f'Advance of ₹{amount:g} recorded.'
            if is_en
            else f'{amount:g} ரூபாய் முன்பணம் பதிவு செய்யப்பட்டது.',
        }

    if any(k in t for k in ["சம்பளம்", "பாக்கி", "எவ்வளவு பணம்"]) or any(
        k in tl for k in ["salary", "pending", "balance", "how much"]
    ):
        rows = summary()
        total = sum(x["pending"] for x in rows)
        return {
            "ok": True,
            "action": "summary",
            "requires_confirmation": False,
            "reply": f"Pending balance to receive this month is ₹{total:g}."
            if is_en
            else f"இந்த மாதம் பெற வேண்டிய மீதித் தொகை {total:g} ரூபாய்.",
            "summary": rows,
            "pending_total": total,
        }

    return {
        "ok": False,
        "reply": "Sorry, I didn't understand. Try saying worked, advance, or salary."
        if is_en
        else "மன்னிக்கவும், புரியவில்லை. வேலை செய்தேன், முன்பணம் அல்லது சம்பளம் என்று சொல்லிப் பாருங்கள்.",
    }

def parse_command(text, lang="ta"):
    parsed = interpret_command(text, lang=lang)
    if parsed.get("ok") and parsed.get("action") in ("attendance", "advance"):
        insert_entry(
            parsed["employer_id"],
            parsed["action"],
            parsed.get("amount", 0),
            entry_date=parsed.get("entry_date"),
            note=parsed.get("note", text.strip()),
        )
    return parsed

@app.get("/api/health")
def health():
    return {"status": "ok", "app": "HisaabSaathi"}

@app.get("/api/employers")
def employers():
    return get_employers()

@app.post("/api/employers")
def add_employer(item: EmployerIn):
    try:
        with db() as con:
            cur = con.execute("INSERT INTO employers(name,monthly_salary,created_at) VALUES(?,?,?)",
                              (item.name.strip(), item.monthly_salary, utc_now_iso()))
            return {"id": cur.lastrowid, "name": item.name.strip(), "monthly_salary": item.monthly_salary}
    except sqlite3.IntegrityError:
        raise HTTPException(409, "Employer already exists")

@app.get("/api/entries")
def list_entries(
    employer_id: int | None = None,
    entry_type: str | None = None,
    limit: int = Query(default=50, ge=1, le=200),
):
    clauses = []
    params: list = []
    if employer_id is not None:
        clauses.append("e.employer_id = ?")
        params.append(employer_id)
    if entry_type is not None:
        if entry_type not in ("attendance", "advance", "payment"):
            raise HTTPException(400, "Invalid entry type")
        clauses.append("e.entry_type = ?")
        params.append(entry_type)
    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    params.append(limit)
    with db() as con:
        rows = con.execute(
            f"""SELECT e.id, e.employer_id, emp.name AS employer, e.entry_type,
                       e.amount, e.entry_date, e.note, e.created_at
                FROM entries e
                JOIN employers emp ON emp.id = e.employer_id
                {where}
                ORDER BY e.entry_date DESC, e.id DESC
                LIMIT ?""",
            params,
        ).fetchall()
        return [dict(r) for r in rows]

@app.post("/api/entries")
def add_entry(item: EntryIn):
    if item.entry_type not in ("attendance", "advance", "payment"):
        raise HTTPException(400, "Invalid entry type")
    return insert_entry(
        item.employer_id,
        item.entry_type,
        item.amount,
        item.entry_date,
        item.note,
        item.request_id,
    )

@app.get("/api/summary")
def get_summary():
    rows = summary()
    return {"month": date.today().strftime("%B %Y"), "employers": rows,
            "monthly_income_total": sum(x["monthly_salary"] for x in rows),
            "advances_total": sum(x["advances"] for x in rows),
            "payments_total": sum(x["payments_received"] for x in rows),
            "pending_total": sum(x["pending"] for x in rows),
            "attendance_total": sum(x["attendance_days"] for x in rows)}

@app.post("/api/voice/preview")
def voice_preview(item: VoiceIn):
    return interpret_command(item.text, lang=item.lang)

@app.post("/api/voice/confirm")
def voice_confirm(item: VoiceConfirmIn):
    is_en = (item.lang == "en")
    if item.action == "summary":
        rows = summary()
        total = sum(x["pending"] for x in rows)
        return {
            "ok": True,
            "action": "summary",
            "reply": f"Pending balance to receive this month is ₹{total:g}."
            if is_en
            else f"இந்த மாதம் பெற வேண்டிய மீதித் தொகை {total:g} ரூபாய்.",
            "summary": rows,
            "pending_total": total,
        }
    if item.action not in ("attendance", "advance", "payment"):
        raise HTTPException(400, "Invalid action")
    if item.employer_id is None:
        raise HTTPException(400, "Employer ID is required")
    insert_entry(
        item.employer_id,
        item.action,
        item.amount,
        item.entry_date,
        item.note,
        item.request_id,
    )
    if item.action == "attendance":
        reply = "Today's attendance saved successfully." if is_en else "இன்றைய வருகை வெற்றிகரமாக சேமிக்கப்பட்டது."
    elif item.action == "advance":
        reply = (
            f"Advance of ₹{item.amount:g} saved successfully."
            if is_en
            else f"{item.amount:g} ரூபாய் முன்பணம் வெற்றிகரமாக சேமிக்கப்பட்டது."
        )
    else:
        reply = (
            f"Salary payment of ₹{item.amount:g} saved successfully."
            if is_en
            else f"{item.amount:g} ரூபாய் சம்பளம் வெற்றிகரமாக சேமிக்கப்பட்டது."
        )
    return {"ok": True, "action": item.action, "reply": reply}

@app.post("/api/voice")
def voice(item: VoiceIn):
    return parse_command(item.text, lang=item.lang)

app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")

@app.get("/")
def home():
    return FileResponse(BASE / "static" / "index.html")
