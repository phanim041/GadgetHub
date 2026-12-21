import re

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from storage import read_data, update_data

from security import (
    hash_password,
    verify_password,
    create_access_token
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# =====================================
# 1. REGISTRATION MODEL
# =====================================

class UserRegister(BaseModel):

    username: str = Field(min_length=1, max_length=100)

    email: str = Field(min_length=3, max_length=254)

    password: str = Field(min_length=6, max_length=128)


# =====================================
# 2. LOGIN MODEL
# =====================================

class UserLogin(BaseModel):

    email: str = Field(min_length=1, max_length=254)

    password: str = Field(min_length=1, max_length=128)


# =====================================
# 3. RESPONSE MODELS
# =====================================

class UserResponse(BaseModel):

    id: int

    username: str

    email: str


class LoginResponse(BaseModel):

    message: str

    access_token: str

    token_type: str

    user: UserResponse


# =====================================
# 4. REGISTER API
# =====================================

@router.post(
    "/register",
    response_model=UserResponse,
    status_code=201
)
def register_user(user: UserRegister):

    username = user.username.strip()

    email = user.email.strip().lower()

    if not username:

        raise HTTPException(
            status_code=400,
            detail="Username is required."
        )

    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):

        raise HTTPException(
            status_code=400,
            detail="Invalid email address."
        )

    new_user = {
        "username": username,
        "email": email,
        "password_hash": hash_password(user.password),
        "role": "customer"
    }

    def add_user(users):

        existing_user = next(
            (
                item for item in users
                if item["email"].strip().lower() == email
            ),
            None
        )

        if existing_user:

            raise HTTPException(
                status_code=409,
                detail="This email is already registered."
            )

        new_user["id"] = max(
            (int(item["id"]) for item in users),
            default=0
        ) + 1

        users.append(new_user)

        return users

    update_data("users", add_user)

    return new_user


# =====================================
# 5. LOGIN API
# =====================================

@router.post(
    "/login",
    response_model=LoginResponse
)
def login_user(user: UserLogin):

    email = user.email.strip().lower()

    users = read_data("users")

    account = next(
        (
            item for item in users
            if item["email"].strip().lower() == email
        ),
        None
    )

    if not account:

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    if not verify_password(
        user.password,
        account["password_hash"]
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    access_token = create_access_token(account["id"])

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": account["id"],
            "username": account["username"],
            "email": account["email"]
        }
    }