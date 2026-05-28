export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (!error) return fallback;

  const data = error.response?.data;

  if (data instanceof Blob) {
    return fallback;
  }

  if (typeof data?.message === 'string') {
    return data.message;
  }

  if (typeof data?.error === 'string') {
    return data.error;
  }

  const status = error.response?.status;

  if (status === 401) {
    return 'Your session has expired. Please log in again.';
  }
  if (status === 403) {
    return 'You do not have permission to perform this action.';
  }
  if (status === 404) {
    return 'The requested resource was not found.';
  }
  if (status === 400) {
    return data?.message || 'Invalid request. Please check your input.';
  }
  if (status >= 500) {
    return 'Server error. Please try again later.';
  }

  if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
    return 'Cannot reach the server. Make sure the API is running on port 5000.';
  }

  if (error.message) {
    return error.message;
  }

  return fallback;
};
