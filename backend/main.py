# backend/main.py
import os
from fastapi import FastAPI, Request, File, UploadFile
from fastapi.responses import RedirectResponse

# Import prediction function
from backend.ml_model import predict_emotion

# Import Spotify auth helpers
from auth import get_auth_url, get_access_token

app = FastAPI()

# ------------------------------
# Root endpoint
# ------------------------------
@app.get("/")
def root():
    return {"message": "Backend running ✅"}

# ------------------------------
# Prediction endpoint
# ------------------------------
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Endpoint to predict emotion from uploaded image.
    """
    # Save uploaded file temporarily
    file_location = f"temp_{file.filename}"
    with open(file_location, "wb") as f:
        f.write(await file.read())

    # Run prediction
    preds = predict_emotion(file_location)

    # Clean up
    os.remove(file_location)

    # Return as JSON
    return {"prediction": preds.tolist()}

# ------------------------------
# Spotify login
# ------------------------------
@app.get("/login")
def login():
    auth_url = get_auth_url()
    print("DEBUG SPOTIFY_REDIRECT_URI (from .env):", os.getenv("SPOTIFY_REDIRECT_URI"))
    print("DEBUG Auth URL being sent to Spotify:", auth_url)
    return RedirectResponse(auth_url)

# ------------------------------
# Spotify callback
# ------------------------------
@app.get("/callback")
def callback(request: Request):
    """Handle Spotify redirect & exchange for access token."""
    code = request.query_params.get("code")
    token_info = get_access_token(code)
    return {"access_token": token_info["access_token"]}
