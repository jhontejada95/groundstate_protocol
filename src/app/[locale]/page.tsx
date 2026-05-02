import { setRequestLocale } from "next-intl/server";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Architecture from "@/components/sections/Architecture";
import RegistryPreview from "@/components/sections/RegistryPreview";
import AnchorAsset from "@/components/sections/AnchorAsset";
import GamingVertical from "@/components/sections/GamingVertical";
import HorizontalScale from "@/components/sections/HorizontalScale";
import WhyNow from "@/components/sections/WhyNow";
import Ask from "@/components/sections/Ask";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Architecture />
        <RegistryPreview />
        <AnchorAsset />
        <GamingVertical />
        <HorizontalScale />
        <WhyNow />
        <Ask />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
