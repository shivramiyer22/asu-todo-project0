from typing import Optional
from datetime import datetime
from fastapi import HTTPException, status
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate
from app.utils.authentication import get_password_hash, verify_password


async def create_user(user_data: UserCreate) -> User:
    """Create a new user."""
    try:
        # Check if user already exists
        existing_user = await User.find_one(User.email == user_data.email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Hash the password
        hashed_password = get_password_hash(user_data.password)
        
        # Create user document
        user = User(
            email=user_data.email,
            hashed_password=hashed_password,
            full_name=user_data.full_name,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )
        
        # Save to database
        await user.insert()
        return user
    except Exception as e:
        print(f"Error in create_user: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create user: {str(e)}"
        )


async def get_user_by_email(email: str) -> Optional[User]:
    """Get user by email."""
    return await User.find_one(User.email == email)


async def get_user_by_id(user_id: str) -> Optional[User]:
    """Get user by ID."""
    return await User.get(user_id)


async def update_user(user_id: str, user_data: UserUpdate) -> Optional[User]:
    """Update user information."""
    user = await User.get(user_id)
    if not user:
        return None
    
    # Update fields if provided
    update_data = user_data.dict(exclude_unset=True)
    if not update_data:
        return user
    
    # Check if email is being updated and if it's already taken
    if "email" in update_data:
        existing_user = await User.find_one(User.email == update_data["email"])
        if existing_user and existing_user.id != user_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
    
    # Update user fields
    for field, value in update_data.items():
        setattr(user, field, value)
    
    user.updated_at = datetime.utcnow()
    await user.save()
    return user


async def authenticate_user(email: str, password: str) -> Optional[User]:
    """Authenticate user with email and password."""
    user = await get_user_by_email(email)
    if not user:
        return None
    
    if not verify_password(password, user.hashed_password):
        return None
    
    return user


async def delete_user(user_id: str) -> bool:
    """Delete user by ID."""
    user = await User.get(user_id)
    if not user:
        return False
    
    await user.delete()
    return True



