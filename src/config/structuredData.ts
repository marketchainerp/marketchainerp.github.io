import { platformDownloads } from "./downloads";
import { pricingFaq, pricingPlans } from "./pricing";
import { absoluteUrl, site } from "./site";
import { localeMeta } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary, translateText } from "../i18n/dictionaries";

const publishedDownloads = platformDownloads.filter((item) => item.url);

function planOffers() {
  return pricingPlans.flatMap((plan) => {
    const url = absoluteUrl(plan.deployment === "LOCAL" ? (plan.billing === "FREE" ? "/download/" : "/license/buy/") : "/signup/");
    const base = { "@type": "Offer", name: plan.name, description: plan.tagline, priceCurrency: "USD", url };
    if (plan.billing === "FREE") return [{ ...base, price: "0" }];
    if (plan.price.oneTime !== undefined) return [{ ...base, price: String(plan.price.oneTime) }];
    if (plan.price.monthly !== undefined) {
      return [
        {
          ...base,
          price: String(plan.price.monthly),
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(plan.price.monthly),
            priceCurrency: "USD",
            unitCode: "MON",
          },
        },
      ];
    }
    return [];
  });
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/brand/marketchain-logo.png"),
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  image: absoluteUrl(site.ogImage.url),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Point of Sale and ERP",
  operatingSystem: publishedDownloads.length
    ? publishedDownloads.map((item) => item.name).join(", ")
    : "Windows, macOS",
  ...(publishedDownloads.length && { downloadUrl: absoluteUrl("/download/") }),
  offers: planOffers(),
};

/** FAQ rich result in the page's language. */
export function faqJsonLd(locale: Locale = "en") {
  const text = getDictionary(locale).pricing.text;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: pricingFaq.map(({ question, answer }) => ({
      "@type": "Question",
      name: translateText(text, question),
      acceptedAnswer: { "@type": "Answer", text: translateText(text, answer) },
    })),
  };
}

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
