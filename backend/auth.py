import os
from dotenv import load_dotenv
import spotipy
from spotipy.oauth2 import SpotifyOAuth

def get_spotify_oauth():
    """Reload .env and return a fresh SpotifyOAuth instance"""
    load_dotenv(override=True)  # force reload
    return SpotifyOAuth(
        client_id=os.getenv("SPOTIFY_CLIENT_ID"),
        client_secret=os.getenv("SPOTIFY_CLIENT_SECRET"),
        redirect_uri=os.getenv("SPOTIFY_REDIRECT_URI"),
        scope="user-library-read user-read-playback-state user-modify-playback-state"
    )

def get_auth_url():
    """Generate Spotify login URL for user."""
    sp_oauth = get_spotify_oauth()
    return sp_oauth.get_authorize_url()

def get_access_token(code):
    """Exchange code for access token after login."""
    sp_oauth = get_spotify_oauth()
    token_info = sp_oauth.get_access_token(code, as_dict=True)
    return token_info
