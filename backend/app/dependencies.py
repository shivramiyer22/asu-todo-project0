from typing import AsyncGenerator
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.models.user import User
from app.models.task import Task


class Database:
    """Database connection manager."""
    
    client: AsyncIOMotorClient = None
    database = None


db = Database()


async def init_database(mongodb_url: str, database_name: str) -> None:
    """Initialize database connection."""
    db.client = AsyncIOMotorClient(mongodb_url)
    db.database = db.client[database_name]
    
    # Initialize Beanie with the database and document models
    await init_beanie(
        database=db.database,
        document_models=[User, Task]
    )


async def close_database() -> None:
    """Close database connection."""
    if db.client:
        db.client.close()


async def get_database() -> AsyncGenerator:
    """Get database instance for dependency injection."""
    yield db.database
