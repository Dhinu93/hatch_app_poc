from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles

DIST_DIR = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist"

app = FastAPI(
        title="Activeer Backend API",
        version="0.1.0",
        description="Modular monolith FastAPI backend for Activeer.",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json"
)

# Mount static assets (JS, CSS) under /ui/assets
ASSETS_DIR = DIST_DIR / "assets"
if ASSETS_DIR.is_dir():
    app.mount("/ui/assets", StaticFiles(directory=str(ASSETS_DIR)), name="assets")


# --- API routes ---

@app.get("/api/health")
async def health():
    return {"status": "ok", "frontend": DIST_DIR.is_dir()}

# --- Redirect root to /ui ---

@app.get("/")
async def root_redirect():
    return RedirectResponse(url="/ui/")


# --- SPA static files & fallback under /ui ---

@app.get("/ui/{full_path:path}")
async def spa_fallback(full_path: str):
    """Serve index.html for all non-API routes (SPA client-side routing)."""
    index = DIST_DIR / "index.html"
    if not index.is_file():
        return JSONResponse({"error": "Frontend not built"}, status_code=503)
    file_path = DIST_DIR / full_path
    if full_path and file_path.is_file():
        return FileResponse(str(file_path))
    return FileResponse(str(index))
