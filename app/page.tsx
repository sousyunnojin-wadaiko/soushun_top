import { Suspense } from "react";

import { Opening } from "./components/Opening";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Performer } from "./components/Performer";
import { History } from "./components/History";
import { SNSSection } from "./components/SNSSection";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Opening />
      <Header />

      <main id="top" className="relative min-h-screen">
        <Hero />
        <About />
        <Performer />
        <History />

        <Suspense
          fallback={
            <section
              id="sns"
              className="min-h-[500px] py-20"
              aria-busy="true"
            />
          }
        >
          <SNSSection />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}