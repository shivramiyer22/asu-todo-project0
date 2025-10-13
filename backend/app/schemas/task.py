from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, validator
from app.models.task import Priority, TaskStatus


class LabelBase(BaseModel):
    """Base label schema."""
    name: str = Field(..., min_length=1, max_length=50)
    color: str = Field(default="#3B82F6", pattern=r"^#[0-9A-Fa-f]{6}$")


class LabelCreate(LabelBase):
    """Schema for label creation."""
    pass


class LabelResponse(LabelBase):
    """Schema for label response."""
    pass


class TaskBase(BaseModel):
    """Base task schema with common fields."""
    title: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=1000)
    priority: Priority = Field(default=Priority.MEDIUM)
    deadline: Optional[datetime] = None


class TaskCreate(TaskBase):
    """Schema for task creation."""
    labels: Optional[List[LabelCreate]] = Field(default_factory=list)
    
    # @validator('deadline')
    # def validate_deadline(cls, v):
    #     """Validate deadline is in the future."""
    #     if v is not None:
    #         # Convert to UTC if timezone-aware, otherwise assume UTC
    #         if v.tzinfo is not None:
    #             v_utc = v.astimezone(datetime.timezone.utc).replace(tzinfo=None)
    #         else:
    #             v_utc = v
    #         
    #         if v_utc <= datetime.utcnow():
    #             raise ValueError('Deadline must be in the future')
    #     return v


class TaskUpdate(BaseModel):
    """Schema for task updates."""
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=1000)
    priority: Optional[Priority] = None
    deadline: Optional[datetime] = None
    status: Optional[TaskStatus] = None
    labels: Optional[List[LabelCreate]] = None
    
    # @validator('deadline')
    # def validate_deadline(cls, v):
    #     """Validate deadline is in the future."""
    #     if v is not None:
    #         # Convert to UTC if timezone-aware, otherwise assume UTC
    #         if v.tzinfo is not None:
    #             v_utc = v.astimezone(datetime.timezone.utc).replace(tzinfo=None)
    #         else:
    #             v_utc = v
    #         
    #         if v_utc <= datetime.utcnow():
    #             raise ValueError('Deadline must be in the future')
    #     return v


class TaskResponse(TaskBase):
    """Schema for task response."""
    id: str
    status: TaskStatus
    labels: List[LabelResponse]
    user_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class TaskListResponse(BaseModel):
    """Schema for task list response with metadata."""
    tasks: List[TaskResponse]
    total: int
    page: int = 1
    per_page: int = 50


class LabelAddRequest(BaseModel):
    """Schema for adding a label to a task."""
    label: LabelCreate


class LabelRemoveRequest(BaseModel):
    """Schema for removing a label from a task."""
    label_name: str = Field(..., min_length=1, max_length=50)
