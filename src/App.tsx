import { useCallback } from "react";
import { LangProvider } from "@/lib/lang";
import { BookingProvider, useBooking } from "@/lib/booking";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QuickInfo } from "@/components/QuickInfo";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Values } from "@/components/Values";
import { Journey } from "@/components/Journey";
import { SmileBanner } from "@/components/SmileBanner";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BackToTop, MobileBar } from "@/components/Floating";
import { QuickBook } from "@/components/QuickBook";

function Layout() {
  const { openBooking } = useBooking();

  // "Book this service" opens the quick booking dialog with the service already selected.
  const handleBook = useCallback((serviceId: string) => openBooking(serviceId), [openBooking]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <QuickInfo />
        <About />
        <Services onBook={handleBook} />
        <Values />
        <Journey />
        <SmileBanner />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
      <MobileBar />
      <BackToTop />
      <QuickBook />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <BookingProvider>
        <ErrorBoundary>
          <Layout />
        </ErrorBoundary>
      </BookingProvider>
    </LangProvider>
  );
}
