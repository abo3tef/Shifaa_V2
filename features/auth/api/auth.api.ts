import { apiClient } from "@/lib/api/client";

import type {
  ApiMessageResponse,
  ClientAuthResponse,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  SocialAuthRequest,
  VerifyEmailRequest,
} from "../types/auth.types";

export async function login(data: LoginRequest): Promise<ClientAuthResponse> {
  const response = await apiClient.post<ClientAuthResponse>("/auth/login", data);
  return response.data;
}

export async function signInWithGoogle(
  data: SocialAuthRequest,
): Promise<ClientAuthResponse> {
  const response = await apiClient.post<ClientAuthResponse>(
    "/auth/social/firebase",
    data,
  );
  return response.data;
}

export async function requestPasswordReset(
  data: ForgotPasswordRequest,
): Promise<ApiMessageResponse> {
  const response = await apiClient.post<ApiMessageResponse>(
    "/auth/forgot-password",
    data,
  );
  return response.data;
}

export async function resetPassword(
  data: ResetPasswordRequest,
): Promise<ApiMessageResponse> {
  const response = await apiClient.post<ApiMessageResponse>(
    "/auth/reset-password",
    data,
  );
  return response.data;
}

export async function logout(): Promise<ApiMessageResponse> {
  const response = await apiClient.post<ApiMessageResponse>("/auth/logout");
  return response.data;
}

export async function register(
  data: RegisterRequest,
): Promise<ApiMessageResponse> {
  const response = await apiClient.post<ApiMessageResponse>(
    "/auth/register",
    data,
  );

  return response.data;
}

export async function verifyEmail(
  data: VerifyEmailRequest,
): Promise<ClientAuthResponse> {
  const response = await apiClient.post<ClientAuthResponse>(
    "/auth/verify-email",
    data,
  );

  return response.data;
}

export async function getSpecializations(): Promise<{ items: string[] }> {
  const response = await apiClient.get<{ items: string[] }>(
    "/doctors/specializations",
  );
  return response.data;
}

export async function resendVerificationCode(
  email: string,
): Promise<ApiMessageResponse> {
  const response = await apiClient.post<ApiMessageResponse>(
    "/auth/resend-verification",
    { email },
  );
  return response.data;
}
