export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export interface RateLimitEntry {
  count: number;
  resetTime: number;
}
