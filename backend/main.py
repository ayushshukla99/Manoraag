from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend import ml_model  # import ml_model.py

app = FastAPI(
    title="Emotion Detection API",
    description="Upload an image and get emotion prediction using DeepFace",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# include router from ml_model
app.include_router(ml_model.router)

# root check
@app.get("/")
def root():
    return {"message": "Backend running ✅"}
