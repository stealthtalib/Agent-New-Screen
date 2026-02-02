const apiConfig = {
  baseUrl: process.env.VITE_APP_BASE_URL as string,
  notificationURL: `${process.env.VITE_APP_BASE_URL}/notification/subscribe`,
};

export { apiConfig };
