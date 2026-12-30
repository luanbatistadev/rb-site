import { getDictionary, hasLocale } from "../../dictionaries";
import type { Locale } from "../../dictionaries";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LegalContent } from "@/components/sections/legal-content";
import { pickfewPrivacy } from "@/data/legal/pickfew-privacy";

export default async function PickfewPrivacidadePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);
  const doc = pickfewPrivacy[locale as Locale];

  return (
    <>
      <Header dict={dict.nav} activePath="/projetos" />
      <main>
        <LegalContent doc={doc} />
      </main>
      <Footer dict={dict.footer} locale={locale} navDict={dict.nav} />
    </>
  );
}
