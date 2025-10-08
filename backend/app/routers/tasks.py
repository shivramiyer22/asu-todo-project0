from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from app.crud.task import (
    create_task, get_tasks_by_user, get_task_by_id,
    update_task, delete_task, add_label_to_task, remove_label_from_task
)
from app.schemas.task import (
    TaskCreate, TaskUpdate, TaskResponse, TaskListResponse,
    LabelAddRequest, LabelRemoveRequest
)
from app.utils.authentication import get_current_active_user
from app.models.user import User

router = APIRouter()


@router.post("/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_new_task(
    task_data: TaskCreate,
    current_user: User = Depends(get_current_active_user)
):
    """Create a new task."""
    task = await create_task(task_data, current_user)
    return TaskResponse(
        id=str(task.id),
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        status=task.status,
        labels=[{"name": label.name, "color": label.color} for label in task.labels],
        user_id=str(task.user_id.id),
        created_at=task.created_at,
        updated_at=task.updated_at
    )


@router.get("/tasks", response_model=TaskListResponse)
async def get_user_tasks(
    label_filter: Optional[str] = Query(None, description="Filter tasks by label name"),
    current_user: User = Depends(get_current_active_user)
):
    """Get all tasks for the current user."""
    tasks = await get_tasks_by_user(current_user, label_filter)
    
    task_responses = []
    for task in tasks:
        task_responses.append(TaskResponse(
            id=str(task.id),
            title=task.title,
            description=task.description,
            priority=task.priority,
            deadline=task.deadline,
            status=task.status,
            labels=[{"name": label.name, "color": label.color} for label in task.labels],
            user_id=str(task.user_id.id),
            created_at=task.created_at,
            updated_at=task.updated_at
        ))
    
    return TaskListResponse(
        tasks=task_responses,
        total=len(task_responses)
    )


@router.get("/tasks/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: str,
    current_user: User = Depends(get_current_active_user)
):
    """Get a specific task by ID."""
    task = await get_task_by_id(task_id, current_user)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return TaskResponse(
        id=str(task.id),
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        status=task.status,
        labels=[{"name": label.name, "color": label.color} for label in task.labels],
        user_id=str(task.user_id.id),
        created_at=task.created_at,
        updated_at=task.updated_at
    )


@router.put("/tasks/{task_id}", response_model=TaskResponse)
async def update_task_details(
    task_id: str,
    task_data: TaskUpdate,
    current_user: User = Depends(get_current_active_user)
):
    """Update a task."""
    task = await update_task(task_id, task_data, current_user)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return TaskResponse(
        id=str(task.id),
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        status=task.status,
        labels=[{"name": label.name, "color": label.color} for label in task.labels],
        user_id=str(task.user_id.id),
        created_at=task.created_at,
        updated_at=task.updated_at
    )


@router.delete("/tasks/{task_id}")
async def delete_task_endpoint(
    task_id: str,
    current_user: User = Depends(get_current_active_user)
):
    """Delete a task."""
    success = await delete_task(task_id, current_user)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return {"message": "Task deleted successfully"}


@router.post("/tasks/{task_id}/labels", response_model=TaskResponse)
async def add_label_to_task_endpoint(
    task_id: str,
    label_request: LabelAddRequest,
    current_user: User = Depends(get_current_active_user)
):
    """Add a label to a task."""
    task = await add_label_to_task(task_id, label_request.label, current_user)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return TaskResponse(
        id=str(task.id),
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        status=task.status,
        labels=[{"name": label.name, "color": label.color} for label in task.labels],
        user_id=str(task.user_id.id),
        created_at=task.created_at,
        updated_at=task.updated_at
    )


@router.delete("/tasks/{task_id}/labels/{label_name}", response_model=TaskResponse)
async def remove_label_from_task_endpoint(
    task_id: str,
    label_name: str,
    current_user: User = Depends(get_current_active_user)
):
    """Remove a label from a task."""
    task = await remove_label_from_task(task_id, label_name, current_user)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return TaskResponse(
        id=str(task.id),
        title=task.title,
        description=task.description,
        priority=task.priority,
        deadline=task.deadline,
        status=task.status,
        labels=[{"name": label.name, "color": label.color} for label in task.labels],
        user_id=str(task.user_id.id),
        created_at=task.created_at,
        updated_at=task.updated_at
    )
