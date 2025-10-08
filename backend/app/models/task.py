from datetime import datetime
from typing import List, Optional
from enum import Enum
from beanie import Document, Link
from pydantic import Field, BaseModel
from app.models.user import User


class Priority(str, Enum):
    """Task priority levels."""
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class TaskStatus(str, Enum):
    """Task completion status."""
    INCOMPLETE = "incomplete"
    COMPLETE = "complete"


class Label(BaseModel):
    """Embedded label document."""
    name: str = Field(..., min_length=1, max_length=50)
    color: str = Field(default="#3B82F6", pattern=r"^#[0-9A-Fa-f]{6}$")
    
    def __str__(self) -> str:
        return f"Label(name={self.name}, color={self.color})"


class Task(Document):
    """Task document model for MongoDB."""
    
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=1000)
    priority: Priority = Field(default=Priority.MEDIUM)
    deadline: Optional[datetime] = None
    status: TaskStatus = Field(default=TaskStatus.INCOMPLETE)
    labels: List[Label] = Field(default_factory=list)
    user_id: Link[User]
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Settings:
        name = "tasks"
        indexes = [
            "user_id",  # Index for user-based queries
            "status",   # Index for status filtering
            "priority", # Index for priority filtering
            "deadline", # Index for deadline sorting
        ]
    
    def __str__(self) -> str:
        return f"Task(title={self.title}, status={self.status}, priority={self.priority})"
    
    def __repr__(self) -> str:
        return self.__str__()
    
    def add_label(self, label: Label) -> bool:
        """Add a label to the task if it doesn't already exist."""
        if not any(existing_label.name == label.name for existing_label in self.labels):
            self.labels.append(label)
            return True
        return False
    
    def remove_label(self, label_name: str) -> bool:
        """Remove a label from the task by name."""
        initial_length = len(self.labels)
        self.labels = [label for label in self.labels if label.name != label_name]
        return len(self.labels) < initial_length
    
    def has_label(self, label_name: str) -> bool:
        """Check if task has a specific label."""
        return any(label.name == label_name for label in self.labels)
