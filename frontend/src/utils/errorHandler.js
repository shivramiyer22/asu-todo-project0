export const parseApiError = (error) => {
  if (!error) return 'An unexpected error occurred';

  // Axios error structure
  if (error.response) {
    const { status, data } = error.response;
    
    // Handle different status codes
    switch (status) {
      case 400:
        return data.detail || 'Bad request. Please check your input.';
      case 401:
        return 'Unauthorized. Please sign in again.';
      case 403:
        return 'Forbidden. You do not have permission to perform this action.';
      case 404:
        return 'Resource not found.';
      case 409:
        return data.detail || 'Conflict. This resource already exists.';
      case 422:
        return data.detail || 'Validation error. Please check your input.';
      case 500:
        return 'Internal server error. Please try again later.';
      default:
        return data.detail || `Error ${status}: ${data.message || 'Something went wrong'}`;
    }
  }

  // Network error
  if (error.request) {
    return 'Network error. Please check your connection and try again.';
  }

  // Other errors
  return error.message || 'An unexpected error occurred';
};

export const displayError = (error, toast) => {
  const message = parseApiError(error);
  toast.error(message);
};

export const handleFormError = (error, setError) => {
  if (error.response?.data?.detail) {
    const detail = error.response.data.detail;
    
    // Handle field-specific errors
    if (typeof detail === 'object') {
      Object.keys(detail).forEach(field => {
        setError(field, { 
          type: 'server', 
          message: Array.isArray(detail[field]) ? detail[field][0] : detail[field]
        });
      });
    } else {
      // General error
      setError('root', { 
        type: 'server', 
        message: detail 
      });
    }
  } else {
    setError('root', { 
      type: 'server', 
      message: parseApiError(error)
    });
  }
};



