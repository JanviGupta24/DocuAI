export const tokenStore = {
  get: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('documind_token');
    }
    return null;
  },
  set: (t: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('documind_token', t);
    }
  },
  clear: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('documind_token');
    }
  },
};
