const trimTrailingSlash = (url: string) => url.replace(/\/+$/, '');

export const APP_URL = trimTrailingSlash(
  import.meta.env.VITE_APP_URL ?? 'https://sernik-acs-platform.onrender.com'
);

export const appLoginUrl = `${APP_URL}/login`;

export const appSignupUrl = `${APP_URL}/signup`;

export const SITE_URL = trimTrailingSlash(
  import.meta.env.VITE_SITE_URL ?? 'https://acs-website.onrender.com'
);

export function canonical(path = '/') {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
