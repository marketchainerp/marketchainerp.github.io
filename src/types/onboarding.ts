export type BusinessTypeCode = string;

export type StartingExperience = "DEMO" | "FRESH" | "IMPORT";

export type LandingOnboardingState = {
  businessName: string;
  businessType: BusinessTypeCode | null;
  startingExperience: StartingExperience | null;
};

export type BusinessTypeOption = {
  code: BusinessTypeCode;
  label: string;
  description: string;
  icon: string;
};

export type DemoPreviewConfig = {
  title: string;
  description: string;
  createLabel: string;
  products: string[];
  ingredients?: string[];
  features: string[];
  demoSupported: boolean;
  unavailableMessage?: string;
};

export type RegistrationPayload = {
  email: string;
  password: string;
  businessName: string;
  businessType: BusinessTypeCode;
  startingExperience: StartingExperience;
};

export type RegistrationResult = {
  client: { id: string };
  auth: { accessToken: string };
  demo: { status: string; workspaceId: string } | null;
};
