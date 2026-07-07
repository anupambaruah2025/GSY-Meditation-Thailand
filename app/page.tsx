import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Story } from "@/components/landing/Story";
import { About } from "@/components/landing/About";
import { Mission } from "@/components/landing/Mission";
import { Kundalini } from "@/components/landing/Kundalini";
import { Benefits } from "@/components/landing/Benefits";
import { YogicMovements } from "@/components/landing/YogicMovements";
import { Quotes } from "@/components/landing/Quotes";
import { Dhams } from "@/components/landing/Dhams";
import { Events } from "@/components/landing/Events";
import { Initiation } from "@/components/landing/Initiation";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

// FAQPage structured data (mirrors the on-page FAQ content)
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Guru Siyag Siddha Yoga (GSSY)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A meditation-and-mantra based yoga drawn from the Nath tradition. Through Shaktipat the dormant Kundalini is awakened, freeing the seeker from disease, addiction and stress while guiding them toward self-realisation.",
      },
    },
    {
      "@type": "Question",
      name: "Is the practice really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. GSSY, including online initiation (Shaktipat Diksha), is always offered completely free of charge to everyone, everywhere.",
      },
    },
    {
      "@type": "Question",
      name: "How do I begin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with the online initiation (Shaktipat Diksha), then chant the Sanjeevani mantra as often as you can while going about daily life, and sit for meditation regularly.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <About />
        <Mission />
        <Kundalini />
        <Benefits />
        <YogicMovements />
        <Quotes />
        <Dhams />
        <Events />
        <Initiation />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
