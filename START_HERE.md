# Bookiloo v0.4 — Local buildathon edition

## Start on Windows (no PowerShell commands required)

1. Close the old Bookiloo backend and website terminals so ports 8000 and 3000 are free.
2. Extract the entire new ZIP to a new folder. Open its `Bookiloo` folder.
3. Double-click `START_BOOKILOO.cmd`. It opens two server windows and installs missing dependencies using the internet. Python and Node.js must already be installed.
4. Keep both server windows open. Wait until the backend says Uvicorn is running on port 8000 and the frontend says Vite is ready on port 3000.
5. Open http://localhost:3000/login (use localhost, not 127.0.0.1, for the frontend).

Local demonstration admin: username `admin`, password `admin12345678`. Admin login opens the administration dashboard. The local launcher initializes this account and explicitly resets its password if this named admin already exists. It refuses to promote an existing student account with this username. This is a known test password: **never expose this launcher or account to the public Internet**. Both servers are bound to loopback. No public deployment is included.

## Student registration

Register with name, username, password (10 or more characters), contact email, grade 6–13 and Tamil/Sinhala/English. The contact email is not verified; no code is sent, no SMTP configuration is necessary. Email and username remain unique. The account is usable immediately and the UI signs the user in after registration. Future sign-ins only require username and password. The email is not displayed publicly; administrators can see it for contact purposes. Use fictional student details for the demo.

## Existing data

The ZIP is a clean copy and contains no user database or uploads. If you have important data from the previous Bookiloo version, stop both servers and back up the entire old `backend/data` folder, then copy that folder into the new `Bookiloo/backend/` before startup. Old unverified accounts can now sign in with their existing password; old email codes are cleared. If the username `admin` is occupied by a non-admin account, the launcher stops with an error rather than upgrading that account's role. Do not delete your original folder.

## Manual startup, if needed

Double-click `Start_Backend.cmd` and `Start_Website.cmd` separately from the project folder. If either fails, the window stays open so you can read the error. Test http://127.0.0.1:8000/docs first, then http://localhost:3000/login. The frontend requires the API to be running.

## Preserved functionality

- Responsive React interface, FastAPI backend, SQLite and PDF file storage.
- Passwords are hashed using scrypt; HttpOnly session cookies and CSRF checks.
- Admin/creator moderation, account restrictions and role management by admin.
- Creator/admin PDF uploads bypass Ollama; students' PDFs use native text extraction or Tesseract OCR and Ollama classification. The local demo launcher enables auto-approval for explicit AI matches with enough readable text and no OCR failures; all other cases remain pending. This is uncalibrated classification, not proof of syllabus alignment. Ollama may be absent; manual review still works.
- Grade/language feed and all-grade Explore.

For optional AI classification: `ollama pull qwen2.5:3b`. Ollama usually starts automatically. Creator uploads do not need Ollama.

## Limitations

This is a local development MVP. Before real student/public use: choose a strong private admin password, remove the demo launcher/default credentials, implement rate limits and abuse protections, privacy/consent review, malware scanning, HTTPS and secure cookies, persistent deployment and backup procedures. No email ownership verification or email-based password reset is available. Official Sri Lankan curriculum reference data have not yet been integrated; contribution credits/unlocking, notifications and other social features are not implemented. Do not expose the development server publicly. Local mobile access requires a separate safe LAN setup with non-demo credentials.

Backend tests: from `backend`, run `.venv\Scripts\python.exe test_smoke.py`. This uses a temporary database only. Frontend type check: `npx tsc --noEmit` from the project root after npm install.


## New in v0.4

- PDF file size is enforced on both browser and backend: 10 MB = 10,000,000 bytes; exactly 10 MB is allowed. PDFs must be unencrypted and have 1–150 pages. The upload screen shows file size and rejects oversize files immediately.
- My Profile: optional private bio, gender, province, district (filtered by province), school. Only the signed-in account can retrieve these extra fields via the profile API. They are not returned to other students or the admin user-list endpoint. Existing email contact behavior is unchanged.
- Students can opt in to the leaderboard in My Profile. Choose a non-identifying username. The leaderboard shows only opted-in active students with approved documents, and only username plus counts. Tabs sort by approved uploads and received likes. No self-likes; one like per account per resource, reversible; restricted voters and removed/pending resources do not count. Admins and creators do not rank. Refresh the leaderboard to see new likes/uploads.
- Existing databases are migrated additively at startup. Back up `backend/data` before moving it into this version. New fields are blank and leaderboard participation is off by default.
- OCR uses the Tesseract executable on PATH or at `C:\Program Files\Tesseract-OCR\tesseract.exe`; `tesseract --list-langs` should show eng, tam, sin. No new Python package required. Ollama uses `qwen2.5:3b` on port 11434. The AI samples the first five pages and up to 5,000 characters, so it can misclassify documents. Handwritten or unreadable pages can require review.

## Trusted same-Wi-Fi demonstration

Use fictional accounts and documents only. Both services are development HTTP servers, not production hosting. First run the normal local launcher once to install dependencies, then stop both windows. Open PowerShell in the new Bookiloo folder, and run the following backend commands (copy each line separately). Do not use the shared local demo password for LAN testing.

```powershell
cd backend
$ip=Read-Host "Enter current Wi-Fi IPv4 address"
$env:BOOKILOO_DEV_MODE="1"; $env:BOOKILOO_AI_AUTO_APPROVE="0"; $env:BOOKILOO_ADMIN_USERNAME="admin"; $env:BOOKILOO_RESET_ADMIN_PASSWORD="1"
$env:BOOKILOO_ADMIN_PASSWORD=([pscredential]::new("admin",(Read-Host "New private password (12+ characters)" -AsSecureString))).GetNetworkCredential().Password
$env:BOOKILOO_FRONTEND_URL="http://${ip}:3000"; .\.venv\Scripts\python.exe -m uvicorn main:app --host $ip --port 8000
```

For an isolated synthetic-document demo only, set `BOOKILOO_AI_AUTO_APPROVE="1"` before starting Uvicorn instead of `0`. Real student uploads should remain subject to human moderation. In a second PowerShell window opened in the main Bookiloo folder:

```powershell
$ip=Read-Host "Enter same Wi-Fi IPv4 address"; npm run dev -- --host $ip --port 3000 --strictPort
```

On the trusted network open `http://YOUR-IP:3000`. Allow firewall access on private networks only, and do not forward router ports. When finished, stop both servers. The standard local launcher resets the demo admin password and binds to loopback.

New regression tests: `python backend/test_v04.py` from the project root with dependencies installed (or run ` .venv\Scripts\python.exe test_v04.py` inside backend). Tests use a synthetic database and mock Ollama responses for decision logic, not a live model.
