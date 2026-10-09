"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type Credentials = { email: string; password: string };
type CredentialsContextValue = {
  credentials: Credentials | null;
  setCredentials: (value: Credentials) => void;
  clearCredentials: () => void;
};

const CredentialsContext = createContext<CredentialsContextValue | null>(null);

export function OnboardingCredentialsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [credentials, setCredentials] = useState<Credentials | null>(null);

  useEffect(() => {
    if (pathname !== "/signup" && !pathname.startsWith("/onboarding/")) {
      setCredentials(null);
    }
  }, [pathname]);
  const value = useMemo(
    () => ({ credentials, setCredentials, clearCredentials: () => setCredentials(null) }),
    [credentials]
  );

  return <CredentialsContext.Provider value={value}>{children}</CredentialsContext.Provider>;
}

export function useOnboardingCredentials() {
  const context = useContext(CredentialsContext);
  if (!context) throw new Error("Onboarding credentials provider is missing.");
  return context;
}
