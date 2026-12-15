import { Header } from "@/components/Header";
import { StageSplash } from "@/components/StageSplash";
import { Hero } from "@/components/Hero";
import { PillarsStrip } from "@/components/PillarsStrip";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { WorksSection } from "@/components/WorksSection";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CompanyContact } from "@/components/CompanyContact";
import { Footer } from "@/components/Footer";
import { getWorks } from "@/lib/microcms";

export default async function HomePage() {
  const { items: works } = await getWorks();

  return (
    <>
      <StageSplash />
      <Header />
      <main id="main-content">
        <Hero />
        <PillarsStrip />
        <ServicesShowcase />
        <WorksSection items={works} />
        <ProcessTimeline />
        <CompanyContact />
      </main>
      <Footer />
    </>
  );
}
