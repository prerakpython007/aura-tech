"use client";
import { usePathname } from "next/navigation";
import Header from "./Header";
import MobileHeader from "./MobileHeader";

const RouteAwareHeader = () => {
  const pathname = usePathname();

  // Hide header on auth pages
  if (pathname?.startsWith("/auth")) {
    return null;
  }

  return (
    <>
      <Header />
      <MobileHeader />
    </>
  );
};

export default RouteAwareHeader;