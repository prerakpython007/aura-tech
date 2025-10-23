"use client";
import { usePathname } from "next/navigation";
import Header from "./Header"; // Adjust import path as needed

const RouteAwareHeader = () => {
  const pathname = usePathname();
  
  // Hide header on auth pages
  if (pathname?.startsWith("/auth")) {
    return null;
  }
  
  return <Header />;
};

export default RouteAwareHeader;