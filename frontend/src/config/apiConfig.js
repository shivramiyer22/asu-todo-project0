export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  TIMEOUT: 10000,
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json'
  }
};

export const APP_CONFIG = {
  NAME: process.env.NEXT_PUBLIC_APP_NAME || 'TODO App',
  VERSION: '1.0.0'
};



