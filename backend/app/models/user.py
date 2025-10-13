from datetime import datetime
from typing import Optional
from beanie import Document, Indexed
from pydantic import EmailStr, Field


class User(Document):
    """User document model for MongoDB."""
    
    email: Indexed(EmailStr, unique=True)
    hashed_password: str
    full_name: str = Field(..., min_length=1, max_length=100)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Settings:
        name = "users"
        indexes = [
            "email",  # Ensure email is indexed for fast lookups
        ]
    
    def __str__(self) -> str:
        return f"User(email={self.email}, full_name={self.full_name})"
    
    def __repr__(self) -> str:
        return self.__str__()




