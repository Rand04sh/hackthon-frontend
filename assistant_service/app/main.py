from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from assistant_service.app.config import settings
from assistant_service.app.routes import router

app = FastAPI(title="Shafaf Real Estate Assistant", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(router)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
