export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/api/v1/signup',
    LOGIN: '/api/v1/login',
    LOGOUT: '/api/v1/logout',
    ME: '/api/v1/me'
  },
  TASKS: {
    BASE: '/api/v1/tasks',
    DETAIL: (id) => `/api/v1/tasks/${id}`,
    LABELS: (id) => `/api/v1/tasks/${id}/labels`
  }
};

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';



