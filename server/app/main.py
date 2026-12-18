
from fastapi import FastAPI

from app.api.v1.router import api_router

app = FastAPI(
    title="SupportPilot API",
    description="AI-powered customer support platform",
    version="0.1.0",
)

app.include_router(api_router, prefix="/api/v1")


@app.get("/", tags=["Root"])
async def root():
    return {
        "message": "Welcome to SupportPilot API",
        "status": "running",
        "version": "0.1.0",
    }
