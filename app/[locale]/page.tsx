import { LandingPage, landingMetadata } from "@/components/landing-page";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return landingMetadata((await params).locale);
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  return <LandingPage language={(await params).locale} />;
}
