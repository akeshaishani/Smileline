'use client';

import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import Particles from "../../components/Particles";
import Header from "../components/header";
import Footer from "../components/footer";
import { trackPageView } from "../utils/tracking";

interface LayoutProps {
  children: ReactNode;
}

export default function SharedLayout({ children }: LayoutProps) {
  const pathname = usePathname();

  useEffect(() => {
    // Track page view when component mounts or pathname changes
    trackPageView(pathname || '/');
  }, [pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 relative">
      <Particles />
      <Header />
      <div className="pt-20">
        {children}
      </div>
      <Footer />
    </div>
  );
}
