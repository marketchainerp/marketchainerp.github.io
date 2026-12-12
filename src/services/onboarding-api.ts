import type {
  BusinessTypeOption,
  RegistrationPayload,
  RegistrationResult,
} from "../types/onboarding";
import { marketChainApiUrl } from "../config/api-url";

export type SignupProvider = "google" | "facebook" | "telegram";

type ApiErrorBody = {
  message?: string;
  error?: string;
};

/**
 * Why a request failed when the backend gave no message of its own. The UI
 * shows a translated message for these; backend messages are shown as sent.
 */
export type OnboardingApiErrorKind =
  | "notConfigured"
  | "requestFailed"
  | "invalidBusinessTypes"
  | "noBusinessTypes"
  | "socialNotConfigured";

export class OnboardingApiError extends Error {
  constructor(message: string, public status?: number, public kind?: OnboardingApiErrorKind) {
    super(message);
    this.name = "OnboardingApiError";
  }
}

async function request<T>(path: string, init: RequestInit): Promise<T> {
  let url: string;
  try {
    url = marketChainApiUrl(path);
  } catch {
    throw new OnboardingApiError(
      "Onboarding API is not configured yet. Set NEXT_PUBLIC_MARKETCHAIN_API_URL.",
      undefined,
      "notConfigured"
    );
  }

  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
    credentials: "include",
  });

  if (!response.ok) {
    let body: ApiErrorBody = {};
    try {
      body = await response.json();
    } catch {
      body = {};
    }

    const backendMessage = body.message || body.error;
    throw new OnboardingApiError(
      backendMessage || "MarketChain onboarding request failed.",
      response.status,
      backendMessage ? undefined : "requestFailed"
    );
  }

  return response.json() as Promise<T>;
}

export function registerWorkspace(payload: RegistrationPayload) {
  const normalizedEmail = payload.email.trim().toLowerCase();
  const businessName = payload.businessName.trim();
  const slug = businessName
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "business";

  return request<RegistrationResult>("/onboarding/register", {
    method: "POST",
    body: JSON.stringify({
      email: normalizedEmail,
      password: payload.password,
      firstName: normalizedEmail.split("@")[0],
      lastName: "",
      businessName,
      storeName: `${slug}-${crypto.randomUUID().slice(0, 8)}`,
      businessType: payload.businessType,
      startingExperience: payload.startingExperience,
      currencyId: "USD",
      languageId: "en",
      numberOfDevice: 1,
      numberOfUser: 1,
      numberOfLocation: 1,
      isTrial: 1,
      isSystem: 0,
    }),
  });
}

export async function getBusinessTypes(): Promise<BusinessTypeOption[]> {
  const response = await request<unknown>("/onboarding/business-types", {
    method: "GET",
    cache: "no-store",
  });

  if (!Array.isArray(response)) {
    throw new OnboardingApiError("Business types response was invalid.", undefined, "invalidBusinessTypes");
  }

  const options = response.flatMap((item): BusinessTypeOption[] => {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.code !== "string" || !item.code.trim() ||
      typeof item.name !== "string" || !item.name.trim() ||
      typeof item.description !== "string" ||
      typeof item.icon !== "string"
    ) {
      return [];
    }

    return [{
      code: item.code,
      label: item.name,
      description: item.description,
      icon: item.icon,
    }];
  });

  if (options.length === 0) {
    throw new OnboardingApiError("No supported business types are available right now.", undefined, "noBusinessTypes");
  }

  return options;
}

export function getSocialSignupUrl(provider: SignupProvider) {
  const callbackPath = "/onboarding/business";
  const params = new URLSearchParams({
    provider,
    callbackPath,
  });

  try {
    return `${marketChainApiUrl(`/auth/${provider}/start`)}?${params.toString()}`;
  } catch {
    throw new OnboardingApiError(
      "Social signup is not configured yet. Set NEXT_PUBLIC_MARKETCHAIN_API_URL.",
      undefined,
      "socialNotConfigured"
    );
  }
}


/** User-facing text for an error: translated for known kinds, otherwise the error's own message. */
export function onboardingErrorMessage(
  error: unknown,
  messages: Record<OnboardingApiErrorKind, string>,
  fallback: string
): string {
  if (error instanceof OnboardingApiError && error.kind) return messages[error.kind];
  return error instanceof Error && error.message ? error.message : fallback;
}
