 const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000/api";
 const API_URLS = {
  // auth endpoints
  LOGIN: `${BASE_URL}/auth/login`,
  LOGOUT: `${BASE_URL}/auth/logout`,
  // category endpoints
  CATEGORIES: `${BASE_URL}/categories`,
};

export default API_URLS;
