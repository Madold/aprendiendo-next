export const AUTH_COOKIE_NAME = "auth-token";
export const REFRESH_COOKIE_NAME = "refresh-token";

export const setAuthCookies = (accessToken: string, refreshToken: string) => {
  document.cookie = `${AUTH_COOKIE_NAME}=${accessToken}; path=/; max-age=3600; SameSite=Strict`;
  document.cookie = `${REFRESH_COOKIE_NAME}=${refreshToken}; path=/; max-age=604800; SameSite=Strict`;
};
export const getAuthCookies = () => {
  const cookies = document.cookie.split(";").reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split("=");
    acc[key] = value;
    return acc;
  }, {} as Record<string, string>);

  return {
    accessToken: cookies[AUTH_COOKIE_NAME],
    refreshToken: cookies[REFRESH_COOKIE_NAME],
  };
};

export const clearAuthCookies = () => {
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  document.cookie = `${REFRESH_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
};

export const hasAuthCookies = () => {
  const { accessToken } = getAuthCookies();
  return !!accessToken;
};
