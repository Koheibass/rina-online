import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NewsSection } from "@/components/NewsSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { CommunitySection } from "@/components/CommunitySection";
import { VoicesSection } from "@/components/VoicesSection";
import { MembershipSection } from "@/components/MembershipSection";
import { JoinSection } from "@/components/JoinSection";
import { OwnerPhilosophy } from "@/components/OwnerPhilosophy";
import { NotesSection } from "@/components/NotesSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <main className="grow bg-paper px-4 lg:px-20 py-4 lg:py-8">
        <NewsSection />
        <FeaturesSection />
        <ActivitiesSection />
        <CommunitySection />
        <VoicesSection />
        <OwnerPhilosophy />
        <MembershipSection />

        <hr className="border-t border-line my-8 lg:my-12" />

        <JoinSection />

        <hr className="border-t border-line my-8 lg:my-12" />

        <NotesSection />
      </main>
      <Footer />
    </>
  );
}
