/** Guide addresses (/docs/<slug>/), kept apart from the content so i18n/config.ts can list them without loading it. */
export const DOC_SLUGS = ["getting-started", "cafe", "phone-shop", "fashion", "mini-mart"] as const;
export type DocSlug = (typeof DOC_SLUGS)[number];
