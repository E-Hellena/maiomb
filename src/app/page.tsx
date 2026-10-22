import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Trends } from "@/components/site/trends";
import { Collection } from "@/components/site/collection";
import { TopSeller } from "@/components/site/top-seller";
import { NewArrivals } from "@/components/site/new-arrivals";
import { Studio } from "@/components/site/studio";
import { TypeMarquee } from "@/components/site/marquee";
import { Faq } from "@/components/site/faq";
import { Testimonials } from "@/components/site/testimonials";
import Footer from "@/components/site/footer";
// import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import { Navbar } from "@/components/site/nav-bar";

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Trends />
        <Collection />
        {/* <CinematicHero /> */}
        <TopSeller />
        <NewArrivals />
        <Studio />
        <TypeMarquee />
        <Faq />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
