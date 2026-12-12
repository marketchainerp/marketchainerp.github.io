import type { Metadata } from "next";
import HomePage from "../../components/HomePage";
import { pageMetadata } from "../../config/site";
import { getDictionary } from "../../i18n/dictionaries";

const t = getDictionary("km").meta;

export const metadata: Metadata = {
  ...pageMetadata({ title: t.homeTitle, description: t.homeDescription, path: "/", locale: "km" }),
  title: { absolute: t.homeTitle },
};

export default function KhmerHome() {
  return <HomePage locale="km" />;
}
