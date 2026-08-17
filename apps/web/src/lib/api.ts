import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject the active tenant ID into every request
apiClient.interceptors.request.use(
  (config) => {
    // In a real app, this would be retrieved from Redux state or localStorage
    const activeTenantId = typeof window !== 'undefined' ? localStorage.getItem('nexus_active_tenant_id') : null;
    const activeTenantSlug = typeof window !== 'undefined' ? localStorage.getItem('nexus_active_tenant_slug') : null;
    
    if (activeTenantId) {
      config.headers['x-tenant-id'] = activeTenantId;
    }
    
    if (activeTenantSlug) {
      config.headers['x-tenant-slug'] = activeTenantSlug;
    }

    // Auth Token injection
    const token = typeof window !== 'undefined' ? localStorage.getItem('nexus_token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor for handling global errors (e.g., 401 Unauthorized)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        const isAuthPage = window.location.pathname.startsWith('/login') || window.location.pathname.startsWith('/register');
        if (!isAuthPage) {
          localStorage.removeItem('nexus_token');
          localStorage.removeItem('nexus_user');
          localStorage.removeItem('nexus_active_tenant_id');
          document.cookie = 'nexus_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);
