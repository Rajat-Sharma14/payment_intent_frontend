import api from '../axios';

export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem('jwt');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const rawUser = localStorage.getItem('user');
  if (!rawUser) return null;
  try {
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
};

export const saveAuth = (data) => {
  const payload = data?.data ?? data;
  const responseData = payload?.data ?? payload;
  const token = responseData?.token || payload?.token ||  data?.token ;
  const user = responseData?.user || payload?.user || data?.user || data?.data?.user || data?.response?.data?.user || null;

  if (token) {
    localStorage.setItem('jwt', token);
  }

  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  return user;
};
