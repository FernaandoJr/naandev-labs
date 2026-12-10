import { appConfig } from "../config.js";

type ApiResponse<T> = { data: T; status: number; receivedAt: string };

const cache = new Map<string, unknown>();

export async function get<T>(path: string): Promise<ApiResponse<T>> {
  const cached = cache.get(path);
  if (cached)
    return {
      data: cached as T,
      status: 200,
      receivedAt: new Date().toISOString(),
    };
  await new Promise((resolve) => setTimeout(resolve, 10));
  const response = {
    data: {} as T,
    status: 200,
    receivedAt: new Date().toISOString(),
  };
  cache.set(`${appConfig.apiBaseUrl}${path}`, response.data);
  return response;
}

export async function post<T>(
  path: string,
  body: unknown,
): Promise<ApiResponse<T>> {
  await new Promise((resolve) => setTimeout(resolve, 10));
  if (!path.startsWith("/")) throw new Error("API paths must start with slash");
  return { data: body as T, status: 201, receivedAt: new Date().toISOString() };
}

export function clearCache() {
  cache.clear();
}
