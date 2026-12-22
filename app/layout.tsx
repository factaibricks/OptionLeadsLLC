import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Option Lead LLC | Performance Marketing & Lead Generation",
  description: "Option Lead LLC helps businesses grow through performance marketing, customer acquisition, and lead generation solutions.",
  metadataBase: new URL("https://optionleads.com"),
  openGraph: { title: "Option Lead LLC", description: "Connecting businesses with meaningful growth opportunities.", url: "https://optionleads.com", siteName: "Option Lead LLC", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}