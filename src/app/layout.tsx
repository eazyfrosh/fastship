import type { Metadata } from "next";
import { Toaster } from "sonner";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import "./globals.css";

export const metadata: Metadata = { title: { default: "FastShip Logistics", template: "%s | FastShip" }, description: "Premium logistics and transparent shipment tracking across the United States." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-US" data-scroll-behavior="smooth"><body>{children}<FirebaseAnalytics/><Toaster richColors position="top-right" /></body></html>;
}
