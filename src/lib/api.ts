const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to get auth token
const getToken = (): string | null => {
  return localStorage.getItem('authToken');
};

// Helper to set auth token
export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

// Helper to remove auth token
export const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

// API request helper
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

// Public API request helper (no auth token required)
const publicApiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

// Auth API
export const authAPI = {
  signup: async (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    gender?: string;
    age?: string;
    newsletterSubscription?: boolean;
  }) => {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login: async (email: string, password: string) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getProfile: async () => {
    return apiRequest('/auth/profile');
  },
};

// Scans API
export const scansAPI = {
  createScan: async (imageFile: File, analysisResult: any = null, isTrial: boolean = false) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    if (analysisResult) {
      formData.append('analysisResult', JSON.stringify(analysisResult));
    }
    formData.append('isTrial', String(isTrial));

    const token = getToken();
    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/scans`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Upload failed' }));
      throw new Error(error.error || 'Upload failed');
    }

    return response.json();
  },

  getScans: async () => {
    return apiRequest('/scans');
  },

  getScan: async (id: string) => {
    return apiRequest(`/scans/${id}`);
  },

  getTrialCount: async () => {
    return apiRequest('/scans/trials');
  },

  getImageUrl: (imagePath: string) => {
    // Remove leading slash if present
    const path = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
    return `${API_BASE_URL.replace('/api', '')}/${path}`;
  },
};

// Kiosks API
export const kiosksAPI = {
  getKiosks: async (params?: { search?: string; type?: string; city?: string; state?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.type) queryParams.append('type', params.type);
    if (params?.city) queryParams.append('city', params.city);
    if (params?.state) queryParams.append('state', params.state);
    
    const query = queryParams.toString();
    return apiRequest(`/kiosks${query ? `?${query}` : ''}`);
  },

  getKiosk: async (id: string) => {
    return apiRequest(`/kiosks/${id}`);
  },
};

// Orders API
export const ordersAPI = {
  getOrders: async () => {
    return apiRequest('/orders');
  },

  getOrder: async (id: string) => {
    return apiRequest(`/orders/${id}`);
  },

  createOrder: async (orderData: any) => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },
};

// Devices API
export const devicesAPI = {
  getDevices: async () => {
    return apiRequest('/devices');
  },

  getDevice: async (id: string) => {
    return apiRequest(`/devices/${id}`);
  },

  linkDevice: async (deviceId: string, serialNumber?: string) => {
    return apiRequest('/devices', {
      method: 'POST',
      body: JSON.stringify({ deviceId, serialNumber }),
    });
  },

  updateDevice: async (id: string, updates: any) => {
    return apiRequest(`/devices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// Appointments API
export const appointmentsAPI = {
  getAppointments: async () => {
    return apiRequest('/appointments');
  },

  getAppointment: async (id: string) => {
    return apiRequest(`/appointments/${id}`);
  },

  createAppointment: async (appointmentData: any) => {
    return apiRequest('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  },

  updateAppointment: async (id: string, updates: any) => {
    return apiRequest(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  cancelAppointment: async (id: string, reason?: string) => {
    return apiRequest(`/appointments/${id}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    });
  },
};

// Doctors API (public endpoint - no auth required)
export const doctorsAPI = {
  getDoctors: async (params?: { search?: string; specialization?: string; city?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.specialization) queryParams.append('specialization', params.specialization);
    if (params?.city) queryParams.append('city', params.city);
    
    const query = queryParams.toString();
    // Use publicApiRequest since doctors endpoint is public
    const token = getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    // Optional: include token if available, but don't require it
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${API_BASE_URL}/doctors${query ? `?${query}` : ''}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  },
  getDoctor: async (id: string) => {
    const token = getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${API_BASE_URL}/doctors/${id}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  },
};

