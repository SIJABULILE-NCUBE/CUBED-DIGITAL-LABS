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
      <Nav />
      {children}
      <TechStack />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
