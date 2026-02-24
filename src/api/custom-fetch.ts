// Custom fetch implementation for Orval-generated clients.
// - Auto prefixes URL with VITE_API_PREFIX (default: /api)
// - Auto attaches Bearer token from localStorage (key: access_token)
// - Parses JSON / PDF / text based on content-type

const isAbsoluteUrl = (url: string) => /^https?:\/\//i.test(url);

const getUrl = (contextUrl: string): string => {
  if (isAbsoluteUrl(contextUrl)) return contextUrl;

  const baseUrl = (import.meta as any).env?.VITE_API_BASE_URL ?? '';
  const prefix = (import.meta as any).env?.VITE_API_PREFIX ?? '/api';

  const normalizedPath = contextUrl.startsWith('/') ? contextUrl : `/${contextUrl}`;
  const hasPrefix =
    normalizedPath === prefix ||
    normalizedPath.startsWith(`${prefix}/`);

  const finalPath = hasPrefix ? normalizedPath : `${prefix}${normalizedPath}`;
  return `${baseUrl}${finalPath}`;
};

const getHeaders = (headers?: HeadersInit): HeadersInit => {
  const token = localStorage.getItem('access_token');

  return {
    Accept: 'application/json',
    ...(headers ?? {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const getBody = async <T>(res: Response): Promise<T> => {
  const contentType = res.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    return (await res.json()) as T;
  }

  if (contentType.includes('application/pdf')) {
    return (await res.blob()) as T;
  }

  // Fallback for text/* and unknown
  return (await res.text()) as T;
};

export type ErrorType<ErrorData> = ErrorData;
export type BodyType<BodyData> = BodyData;

export const customFetch = async <T>(
  url: string,
  options: RequestInit,
): Promise<T> => {
  const requestUrl = getUrl(url);
  const requestInit: RequestInit = {
    ...options,
    headers: getHeaders(options.headers),
  };

  const res = await fetch(requestUrl, requestInit);

  if (!res.ok) {
    const err: globalThis.Error & { info?: any; status?: number } = new globalThis.Error(
      `HTTP error ${res.status}`,
    );
    err.status = res.status;

    try {
      const text = await res.text();
      err.info = text ? JSON.parse(text) : {};
    } catch {
      err.info = {};
    }

    throw err;
  }

  return getBody<T>(res);
};
