from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime
from database.models import RoleEnum, SessionTypeEnum, MessageRoleEnum

# --- Auth & User ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    role: RoleEnum
    created_at: datetime

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

# --- Chat & Sessions ---
class ChatMessage(BaseModel):
    role: MessageRoleEnum
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    session_id: Optional[int] = None

class ChatResponse(BaseModel):
    response: str
    session_id: int

class SessionResponse(BaseModel):
    id: int
    user_id: int
    type: SessionTypeEnum
    started_at: datetime
    ended_at: Optional[datetime] = None

    class Config:
        orm_mode = True
