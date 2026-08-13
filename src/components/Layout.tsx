import type { ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import WhatsAppFab from "./WhatsAppFab";
import CodeRain from "./CodeRain";
import TechStack from "./TechStack";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <CodeRain />
      <div className="bg-glow" />
      <div className="grain" />
      <a href="#main" className="skip-link">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <TechStack />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
