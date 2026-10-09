export const marketChainApiBaseUrl =
  process.env.NEXT_PUBLIC_MARKETCHAIN_API_URL?.replace(/\/+$/, "");

export function marketChainApiUrl(path: string) {
  if (!marketChainApiBaseUrl) {
    throw new Error("Onboarding API is not configured. Set NEXT_PUBLIC_MARKETCHAIN_API_URL.");
  }

  return `${marketChainApiBaseUrl}/${path.replace(/^\/+/, "")}`;
}
