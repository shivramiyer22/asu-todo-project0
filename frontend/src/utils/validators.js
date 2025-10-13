export const validateEmail = (email) => {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailRegex.test(email);
};

export const validatePasswordStrength = (password) => {
  const minLength = password.length >= 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return {
    isValid: minLength,
    minLength,
    hasUpperCase,
    hasLowerCase,
    hasNumbers,
    hasSpecialChar,
    strength: [
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar
    ].filter(Boolean).length
  };
};

export const validateTaskTitle = (title) => {
  if (!title || title.trim().length === 0) {
    return { isValid: false, message: 'Title is required' };
  }
  if (title.length > 200) {
    return { isValid: false, message: 'Title must be less than 200 characters' };
  }
  return { isValid: true };
};

export const validateTaskDescription = (description) => {
  if (description && description.length > 1000) {
    return { isValid: false, message: 'Description must be less than 1000 characters' };
  }
  return { isValid: true };
};

export const validateLabelName = (name) => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, message: 'Label name is required' };
  }
  if (name.length > 50) {
    return { isValid: false, message: 'Label name must be less than 50 characters' };
  }
  return { isValid: true };
};

export const validateColorHex = (color) => {
  const hexRegex = /^#[0-9A-Fa-f]{6}$/;
  return hexRegex.test(color);
};

export const sanitizeString = (str) => {
  if (!str) return '';
  return str.trim().replace(/[<>]/g, '');
};



