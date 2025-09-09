// Simple in-memory storage for development
// TODO: Replace with AsyncStorage for production
let authToken = null;
let userData = null;

export const AuthStorage = {
  // Store authentication data
  setAuth: (token, user) => {
    authToken = token;
    userData = user;
    console.log('Auth data stored successfully:', { token: token?.substring(0, 10) + '...', user: user?.name });
  },

  // Get stored token
  getToken: () => {
    return authToken;
  },

  // Get stored user data
  getUser: () => {
    return userData;
  },

  // Clear authentication data
  clearAuth: () => {
    authToken = null;
    userData = null;
    console.log('Auth data cleared');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!authToken;
  }
};
