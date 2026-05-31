# Docker Setup (Windows)

If you see `docker is not recognized`, Docker Desktop is **not installed** or not in your PATH.

## Step 1: Install Docker Desktop

1. Download: https://www.docker.com/products/docker-desktop/
2. Run the installer (`Docker Desktop Installer.exe`)
3. When asked, enable **Use WSL 2 instead of Hyper-V** (recommended)
4. Restart your PC if prompted

### Or install via winget (PowerShell as Administrator)

```powershell
winget install Docker.DockerDesktop
```

Then restart your computer.

## Step 2: Start Docker Desktop

1. Open **Docker Desktop** from the Start menu
2. Wait until the whale icon in the system tray shows **Docker Desktop is running**
3. First launch may take 1–2 minutes

## Step 3: Verify Docker works

Open a **new** PowerShell window (important — refreshes PATH):

```powershell
docker --version
docker compose version
```

You should see version numbers, not an error.

## Step 4: Run the app

```powershell
cd C:\Users\dell\OneDrive\Desktop\car_dekho
docker compose up --build
```

Open **http://localhost:8080**

---

## Still not working?

| Problem | Fix |
|---------|-----|
| `docker` not recognized after install | Close all terminals, restart PC, open new PowerShell |
| Docker Desktop won't start | Enable virtualization in BIOS; install WSL 2: `wsl --install` |
| Port 8080 in use | Change `8080:80` to `3000:80` in `docker-compose.yml` |
| Build very slow | First run downloads ~1.5 GB SQL Server image — wait 5–10 min |

---

## Alternative: Run without Docker

If you already have **SQL Server** installed locally:

```powershell
cd C:\Users\dell\OneDrive\Desktop\car_dekho
npm install
npm run install:all
npm run seed
npm run dev
```

Open **http://localhost:5173** (ensure `backend/src/.env` has your SQL Server password).
