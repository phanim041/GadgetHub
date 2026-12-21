import os
import jwt
import secrets

from pathlib import Path
from datetime import datetime, timedelta, timezone

from pwdlib import PasswordHash
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from storage import read_data


# PASSWORD HASHING

password_hash = PasswordHash.recommended()


def hash_password(password):

    return password_hash.hash(password)


def verify_password(password, hashed_password):

    return password_hash.verify(password, hashed_password)


# JWT CONFIGURATION

BASE_DIR = Path(__file__).resolve().parent

SECRET_FILE = BASE_DIR / ".jwt_secret"


def get_secret_key():

    environment_secret = os.getenv("JWT_SECRET_KEY", "").strip()

    if environment_secret:

        if len(environment_secret) < 32:

            raise ValueError("JWT secret must contain at least 32 characters.")

        return environment_secret

    # Production must use an environment secret

    if os.getenv("APP_ENV", "development").lower() == "production":

        raise RuntimeError("JWT_SECRET_KEY is required in production.")

    # Local development secret

    if not SECRET_FILE.exists():

        SECRET_FILE.write_text(
            secrets.token_hex(32),
            encoding="utf-8"
        )

    return SECRET_FILE.read_text(
        encoding="utf-8"
    ).strip()


SECRET_KEY = get_secret_key()

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_HOURS = 24

bearer_scheme = HTTPBearer(auto_error=False)


# GENERATE ACCESS TOKEN

def create_access_token(user_id):

    expire = datetime.now(timezone.utc) + timedelta(
        hours=ACCESS_TOKEN_EXPIRE_HOURS
    )

    payload = {
        "sub": str(user_id),
        "exp": expire
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# VERIFY LOGGED-IN USER

def get_authenticated_user(
    credentials: HTTPAuthorizationCredentials = Depends(
        bearer_scheme
    )
):

    unauthorized_error = HTTPException(
        status_code=401,
        detail="Invalid or expired access token.",
        headers={"WWW-Authenticate": "Bearer"}
    )

    if credentials is None:

        raise unauthorized_error

    try:

        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            options={"require": ["sub", "exp"]}
        )

        user_id = payload.get("sub")

    except jwt.InvalidTokenError:

        raise unauthorized_error

    users = read_data("users")

    user = next(
        (
            item for item in users
            if str(item["id"]) == user_id
        ),
        None
    )

    if user is None:

        raise unauthorized_error

    return {
        "id": user["id"],
        "username": user["username"],
        "email": user["email"]
    }