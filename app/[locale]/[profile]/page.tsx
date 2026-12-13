import { LandingPage, landingMetadata } from "@/components/landing-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/[profile]">) {
  const { locale, profile } = await params;
  return landingMetadata(locale, profile);
}

export default async function Page({ params }: PageProps<"/[locale]/[profile]">) {
  const { locale, profile } = await params;
  return <LandingPage language={locale} profile={profile} />;
}
