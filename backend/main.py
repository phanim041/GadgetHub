import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from auth import router as auth_router
from products import router as products_router
from orders import router as orders_router

from storage import initialize_storage


# INITIALIZE STORAGE ON STARTUP

@asynccontextmanager
async def lifespan(app):

    initialize_storage()

    yield


# FASTAPI APPLICATION

app = FastAPI(
    title="GadgetHub API",
    description="GadgetHub E-Commerce Backend",
    version="1.0.0",
    lifespan=lifespan
)


# ALLOWED FRONTEND ORIGINS

allowed_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]


# CORS CONFIGURATION

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# INCLUDE API ROUTERS

app.include_router(auth_router)

app.include_router(products_router)

app.include_router(orders_router)


# HOME API

@app.get("/")
def home():

    return {
        "message": "Welcome to GadgetHub API",
        "status": "Running"
    }


# HEALTH CHECK API

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "backend": "FastAPI"
    }