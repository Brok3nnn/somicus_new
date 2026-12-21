import type { Metadata } from "next";
import { SomicusStage } from "@/components/somicus-stage";
import { COPY } from "@/content/copy";

export const metadata: Metadata = {
  title: { absolute: COPY.de.meta.title },
  description: COPY.de.meta.description,
  alternates: {
    canonical: "/de",
    languages: {
      en: "/",
      de: "/de",
    },
  },
  openGraph: {
    title: COPY.de.meta.title,
    description: COPY.de.meta.description,
    locale: "de_AT",
  },
};

export default function GermanHomePage() {
  return <SomicusStage initialLocale="de" />;
}
