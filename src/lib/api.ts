const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Helper function to get auth token
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to set auth token
export const setToken = (token: string) => {
  localStorage.setItem('token', token);
};

// Helper function to remove auth token
export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// API request helper
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  signup: async (name: string, email: string, password: string) => {
    const data = await apiRequest('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    if (data.token) {
      setToken(data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  login: async (email: string, password: string) => {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    removeToken();
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// Trip API
export const tripAPI = {
  create: async (tripData: any) => {
    return apiRequest('/api/trips', {
      method: 'POST',
      body: JSON.stringify(tripData),
    });
  },

  getAll: async () => {
    return apiRequest('/api/trips');
  },

  getAllAdmin: async () => {
    return apiRequest('/api/trips/all');
  },

  update: async (id: string, tripData: any) => {
    return apiRequest(`/api/trips/${id}`, {
      method: 'PUT',
      body: JSON.stringify(tripData),
    });
  },

  delete: async (id: string) => {
    return apiRequest(`/api/trips/${id}`, {
      method: 'DELETE',
    });
  },
};

// Booking API
export const bookingAPI = {
  create: async (bookingData: any) => {
    return apiRequest('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  getAll: async () => {
    return apiRequest('/api/bookings');
  },

  getAllAdmin: async () => {
    return apiRequest('/api/bookings/all');
  },

  update: async (id: string, bookingData: any) => {
    return apiRequest(`/api/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookingData),
    });
  },
};

// User API
export const userAPI = {
  getAll: async () => {
    return apiRequest('/api/users');
  },
};

// Stats API
export const statsAPI = {
  getStats: async () => {
    return apiRequest('/api/stats');
  },
};

