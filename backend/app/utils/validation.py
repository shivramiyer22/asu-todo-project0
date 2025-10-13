import re
from datetime import datetime
from typing import Optional
from app.models.task import Priority


def validate_email(email: str) -> bool:
    """Validate email format."""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None


def validate_password_strength(password: str) -> tuple[bool, list[str]]:
    """Validate password strength and return validation result with error messages."""
    errors = []
    
    if len(password) < 8:
        errors.append("Password must be at least 8 characters long")
    
    if not any(c.isupper() for c in password):
        errors.append("Password must contain at least one uppercase letter")
    
    if not any(c.islower() for c in password):
        errors.append("Password must contain at least one lowercase letter")
    
    if not any(c.isdigit() for c in password):
        errors.append("Password must contain at least one digit")
    
    if not any(c in "!@#$%^&*()_+-=[]{}|;:,.<>?" for c in password):
        errors.append("Password must contain at least one special character")
    
    return len(errors) == 0, errors


def validate_priority(priority: str) -> bool:
    """Validate priority value."""
    return priority in [Priority.HIGH, Priority.MEDIUM, Priority.LOW]


def validate_deadline(deadline: Optional[datetime]) -> tuple[bool, Optional[str]]:
    """Validate deadline is in the future."""
    if deadline is None:
        return True, None
    
    if deadline <= datetime.utcnow():
        return False, "Deadline must be in the future"
    
    return True, None


def validate_color_hex(color: str) -> bool:
    """Validate color hex format (#RRGGBB)."""
    pattern = r'^#[0-9A-Fa-f]{6}$'
    return re.match(pattern, color) is not None


def sanitize_string(text: str, max_length: int = 1000) -> str:
    """Sanitize string input by trimming whitespace and limiting length."""
    if not text:
        return ""
    
    # Remove leading/trailing whitespace
    sanitized = text.strip()
    
    # Limit length
    if len(sanitized) > max_length:
        sanitized = sanitized[:max_length]
    
    return sanitized


def validate_label_name(name: str) -> tuple[bool, Optional[str]]:
    """Validate label name format."""
    if not name or not name.strip():
        return False, "Label name cannot be empty"
    
    if len(name.strip()) > 50:
        return False, "Label name must be 50 characters or less"
    
    # Check for invalid characters
    if not re.match(r'^[a-zA-Z0-9\s\-_]+$', name.strip()):
        return False, "Label name can only contain letters, numbers, spaces, hyphens, and underscores"
    
    return True, None




