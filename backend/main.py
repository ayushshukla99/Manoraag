import os   # ✅ add this
from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse
from backend.auth import get_auth_url, get_access_token

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Backend running ✅"}

@app.get("/login")
def login():
    auth_url = get_auth_url()
    # Debugging info
    print("DEBUG SPOTIFY_REDIRECT_URI (from .env):", os.getenv("SPOTIFY_REDIRECT_URI"))
    print("DEBUG Auth URL being sent to Spotify:", auth_url)
    return RedirectResponse(auth_url)

@app.get("/callback")
def callback(request: Request):
    """Step 2: Handle Spotify redirect & get access token."""
    code = request.query_params.get("code")
    token_info = get_access_token(code)
    return {"access_token": token_info["access_token"]}
