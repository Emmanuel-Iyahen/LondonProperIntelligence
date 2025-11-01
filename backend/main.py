from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.utils.config import settings
from app.utils.logging import log
from app.api.routes import predictions, areas

# Create FastAPI app
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(
    predictions.router,
    prefix=settings.API_V1_STR,
    tags=["predictions"]
)

app.include_router(
    areas.router,
    prefix=settings.API_V1_STR,
    tags=["areas"]
)

@app.on_event("startup")
async def startup_event():
    """Run on application startup"""
    log.info("Starting London Property Intelligence API")
    log.info(f"Environment: {settings.PROJECT_NAME} v{settings.VERSION}")

@app.on_event("shutdown") 
async def shutdown_event():
    """Run on application shutdown"""
    log.info("Shutting down London Property Intelligence API")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "London Property Intelligence API",
        "version": settings.VERSION,
        "docs": "/docs",
        "health": "/api/v1/predictions/health"
    }

@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy", "service": "london-property-api"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )