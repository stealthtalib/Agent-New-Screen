import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import { apiConfig } from "@/config";
import type { AuthService } from "@/modules/admin/services/authServices";

export abstract class BaseAPI {
  protected baseUrl: string;
  protected axiosInstance: AxiosInstance;
  protected authService: AuthService; // Define the appropriate type for authService

  constructor(authService: AuthService) {
    this.baseUrl = apiConfig.baseUrl ? apiConfig.baseUrl : "";
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
    this.authService = authService;
    this.enableInterceptors();
  }

  private enableInterceptors(): void {
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Attach token from Cookies

        // Attach token from authService
        if (this.authService) {
          const accessToken = this.authService.getToken();

          if (accessToken) {
            config.headers["Authorization"] = `Bearer ${accessToken}`;
          }
        }

        // Generate signature
        // const signature = this.generateSignature(config);
        // if (signature) {
        //   config.headers["x-signature"] = signature;
        // }

        return config;
      },
      (error) => {
        console.error("Request error:", error);
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      this.getSuccessResponseHandler(),
      this.getErrorResponseHandler()
    );
  }

  private getSuccessResponseHandler() {
    return (response: AxiosResponse) => response;
  }

  private didAccessTokenExpire(response: AxiosResponse): boolean {
    return response.data.message === "Token signature expired.";
  }

  private getErrorResponseHandler() {
    return async (error: unknown) => {
      if (axios.isAxiosError(error) && error.response) {
        if (
          error.response.status === 401 &&
          this.didAccessTokenExpire(error.response)
        ) {
          this.authService.removeToken();
          window.location.href = "/login";
        }
        if (
          error.response.data.message ===
            "Auth token not found or invalid. Please login again." &&
          error.status === 403
        ) {
          this.authService.removeToken();
          window.location.href = "/login";
        }
      }
      return Promise.reject(error);
    };
  }

  private constructUrl(endpoint: string): string {
    return endpoint.startsWith("/")
      ? `${this.baseUrl}${endpoint}`
      : `${this.baseUrl}/${endpoint}`;
  }

  protected get<T = unknown>(
    url: string,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.get(this.constructUrl(url), {
      params: params || {}, // Default to empty object
      headers: headers || {}, // Default to empty object
    });
  }

  protected post<T = unknown>(
    url: string,
    data?: unknown,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.post(this.constructUrl(url), data, {
      params: params || {}, // Default to empty object
      headers: headers || {}, // Default to empty object
    });
  }

  protected put<T = unknown>(
    url: string,
    data?: unknown,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.put(this.constructUrl(url), data, {
      params: params || {}, // Default to empty object
      headers: headers || {}, // Default to empty object
    });
  }

  protected patch<T = unknown>(
    url: string,
    data?: unknown,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.patch(this.constructUrl(url), data, {
      params: params || {}, // Default to empty object
      headers: headers || {}, // Default to empty object
    });
  }

  protected delete<T = unknown>(
    url: string,
    params?: Record<string, unknown>,
    headers?: Record<string, string>
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete(this.constructUrl(url), {
      params: params || {}, // Default to empty object
      headers: headers || {}, // Default to empty object
    });
  }
}
