export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3200/api',
  apiEndpoints: {
    register: '/auth/register',
    login: '/auth/login',
    logout: '/logout',
    profile: '/profile',
    refreshToken: '/refresh-token'
  }
};
