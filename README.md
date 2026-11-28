# HisaabSaathi – Your Work. Your Income. Your Voice.

Bilingual (**Tamil & English**) voice-powered income, attendance, and advance ledger for domestic workers.

## Project Overview
HisaabSaathi helps domestic workers track agreed monthly salaries, daily attendance, advances received, salary payments, and pending balances across multiple employers using natural Tamil or English voice commands or quick mobile-friendly taps.

## Features
- **Bilingual UI (`தமிழ்` / `English`)**: Instant language switching across headings, metrics, forms, validation messages, and spoken replies.
- **Tamil & English Voice Workflow**:
  `Microphone → Speech Recognition (ta-IN / en-IN) → Editable Transcription → Command Preview → User Confirmation → FastAPI → SQLite → Spoken/Text Response`
- **Mobile-First Dashboard**:
  - `மாத வருமானம்` / Monthly Income (agreed salaries)
  - `மொத்த வேலை நாட்கள்` / Total Attendance
  - `பெற்ற முன்பணம்` / Advances Received
  - `நிலுவை சம்பளம்` / Pending Salary
  - Employer management with one-tap attendance, advance, and payment recording
  - Filterable transaction history (`பரிவர்த்தனை வரலாறு`)
- **Safety & Data Integrity**:
  - Non-mutating voice preview (`/api/voice/preview`) before persistence (`/api/voice/confirm`)
  - Explicit confirmation step for financial changes (advances & payments)
  - `request_id` deduplication to prevent duplicate submissions
  - Persistent SQLite storage with foreign key enforcement

## Architecture
- **Frontend**: Vanilla HTML5, CSS3 (deep teal, white, and mint green mobile-first design), and modular JavaScript (`app/static/`) using native `<dialog>`, Web Speech API (`SpeechRecognition`), and `speechSynthesis`.
- **Backend**: FastAPI (`app/main.py`) serving static assets and REST endpoints with Pydantic v2 validation.
- **Database**: SQLite (`employers`, `entries`, `request_dedup` tables), persisted via Docker volume at `/data/hisaabsaathi.db`.

## Technology Stack
- Python 3.12, FastAPI, Uvicorn, Pydantic v2, SQLite
- HTML5, CSS3, Vanilla JavaScript (ES6+)
- Pytest & HTTPX for automated API/integration testing
- Docker & Docker Compose

## Docker Installation & Deployment
1. Ensure **Docker Desktop** (or Docker Engine + Compose v2) is running.
2. Validate, build, and start the container:
   ```powershell
   docker compose config
   docker compose build
   docker compose up -d
   ```
3. Verify the health check and open the app:
   - App: `http://localhost:8000`
   - Health: `http://localhost:8000/api/health`
4. Data is persisted in the named Docker volume `hisaabsaathi_data` (`/data/hisaabsaathi.db`), surviving container restarts.
5. Stop containers (preserving data volume):
   ```powershell
   docker compose down
   ```

## Local Setup (Without Docker)
```powershell
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
Open `http://127.0.0.1:8000`

## API Endpoints
- `GET /` — Web dashboard
- `GET /api/health` — Service health check (`{"status": "ok", "app": "HisaabSaathi"}`)
- `GET /api/employers` — List employers
- `POST /api/employers` — Create an employer (`name`, `monthly_salary`)
- `GET /api/entries` — Transaction history (`employer_id`, `entry_type`, `limit` query params)
- `POST /api/entries` — Record `attendance`, `advance`, or `payment`
- `GET /api/summary` — Current month totals and per-employer breakdown
- `POST /api/voice/preview` — Interpret Tamil/English command without writing to SQLite
- `POST /api/voice/confirm` — Persist confirmed voice action to SQLite
- `POST /api/voice` — Legacy direct voice command endpoint (preserved for compatibility)

## Tamil Voice Browser Requirements
- Speech-to-text uses the browser's `SpeechRecognition` / `webkitSpeechRecognition` API with `ta-IN` (or `en-IN`), which is supported in Chromium-based browsers (Chrome, Edge, Android Chrome) over `localhost` or HTTPS with microphone permission.
- Spoken replies use browser `speechSynthesis` (`ta-IN` / `en-IN`) where available.
- On browsers without Web Speech API support, the UI clearly states the limitation and provides an editable text input + sample command chips.

## Testing Instructions
Run the automated backend & integration test suite:
```powershell
python -m pytest -v
```
