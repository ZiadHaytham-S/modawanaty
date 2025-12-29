import Footer from "@/components/navigation/footer";
import Navbar from "@/components/navigation/navbar";
import ScrollToTop from "@/components/navigation/scroll-to-top";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <figure className="fixed -top-60 start-[50%] -translate-x-[50%] size-80 md:size-[30rem] bg-gradient-to-tr from-primary/40 to-transparent rounded-full blur-3xl opacity-20 -z-10 pointer-events-none" />
      <Navbar />
      <div className="container space-y-12 md:space-y-20 py-24 md:py-32 pb-20">{children}</div>
      <Footer />
      <ScrollToTop />
    </main>
  );
}
