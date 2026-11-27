import { Announcement, Nav } from "@/sections/nav";
import { Hero } from "@/sections/hero";
import { Proof } from "@/sections/proof";
import { Features } from "@/sections/features";
import { Pricing } from "@/sections/pricing";
import { Cta, Faq, Footer, Testimonial } from "@/sections/closing";

export default function Home() {
  return (
    <>
      <Announcement />
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Features />
        <Testimonial />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
