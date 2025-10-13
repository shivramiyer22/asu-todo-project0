from typing import List, Optional
from datetime import datetime
from fastapi import HTTPException, status
from app.models.task import Task, Label
from app.models.user import User
from app.schemas.task import TaskCreate, TaskUpdate, LabelCreate


async def create_task(task_data: TaskCreate, user: User) -> Task:
    """Create a new task for a user."""
    try:
        # Convert label schemas to label models
        labels = []
        if task_data.labels:
            for label_data in task_data.labels:
                label = Label(name=label_data.name, color=label_data.color)
                labels.append(label)
        
        # Create task document
        task = Task(
            title=task_data.title,
            description=task_data.description,
            priority=task_data.priority,
            deadline=task_data.deadline,
            labels=labels,
            user_id=str(user.id),
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )
        
        # Save to database
        await task.insert()
        return task
    except Exception as e:
        print(f"Error in create_task: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create task: {str(e)}"
        )


async def get_tasks_by_user(user: User, label_filter: Optional[str] = None) -> List[Task]:
    """Get all tasks for a user, optionally filtered by label."""
    query = Task.find(Task.user_id == str(user.id))
    
    if label_filter:
        # Filter tasks that contain the specified label
        query = query.find(Task.labels.name == label_filter)
    
    tasks = await query.to_list()
    return tasks


async def get_task_by_id(task_id: str, user: User) -> Optional[Task]:
    """Get a specific task by ID for a user."""
    task = await Task.get(task_id)
    if not task or task.user_id != str(user.id):
        return None
    return task


async def update_task(task_id: str, task_data: TaskUpdate, user: User) -> Optional[Task]:
    """Update a task."""
    task = await get_task_by_id(task_id, user)
    if not task:
        return None
    
    # Update fields if provided
    update_data = task_data.dict(exclude_unset=True)
    if not update_data:
        return task
    
    # Handle labels separately since they need special conversion
    if 'labels' in update_data:
        labels = []
        if update_data['labels']:
            for label_data in update_data['labels']:
                label = Label(name=label_data['name'], color=label_data['color'])
                labels.append(label)
        task.labels = labels
        del update_data['labels']  # Remove from update_data to avoid direct assignment
    
    # Update other task fields
    for field, value in update_data.items():
        setattr(task, field, value)
    
    task.updated_at = datetime.utcnow()
    await task.save()
    return task


async def delete_task(task_id: str, user: User) -> bool:
    """Delete a task."""
    task = await get_task_by_id(task_id, user)
    if not task:
        return False
    
    await task.delete()
    return True


async def add_label_to_task(task_id: str, label_data: LabelCreate, user: User) -> Optional[Task]:
    """Add a label to a task."""
    task = await get_task_by_id(task_id, user)
    if not task:
        return None
    
    # Create new label
    new_label = Label(name=label_data.name, color=label_data.color)
    
    # Add label if it doesn't already exist
    if task.add_label(new_label):
        task.updated_at = datetime.utcnow()
        await task.save()
    
    return task


async def remove_label_from_task(task_id: str, label_name: str, user: User) -> Optional[Task]:
    """Remove a label from a task."""
    task = await get_task_by_id(task_id, user)
    if not task:
        return None
    
    # Remove label
    if task.remove_label(label_name):
        task.updated_at = datetime.utcnow()
        await task.save()
    
    return task


async def filter_tasks_by_label(user: User, label_name: str) -> List[Task]:
    """Filter tasks by label name (stretch goal)."""
    tasks = await Task.find(
        Task.user_id == str(user.id),
        Task.labels.name == label_name
    ).to_list()
    return tasks



