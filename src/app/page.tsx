import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { personSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Metrics } from "@/components/sections/Metrics";
import { Stack } from "@/components/sections/Stack";
import { Credentials } from "@/components/sections/Credentials";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema} />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Work />
        <Metrics />
        <Stack />
        <Credentials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
