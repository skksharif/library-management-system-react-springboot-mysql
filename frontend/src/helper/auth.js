
let listeners = [];

export const isAuthenticated = () => !!localStorage.getItem('token');

export const subscribe = (listener) => {
  listeners.push(listener);
};

export const notify = () => {
  listeners.forEach((listener) => listener());
};
