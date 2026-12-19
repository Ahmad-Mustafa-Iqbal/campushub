import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://campushub.vercel.app"),
  title: {
    default: "CampusHub — One calm place for everything campus",
    template: "%s · CampusHub",
  },
  description:
    "CampusHub is a student productivity app built with the Next.js App Router. Track assignments, browse your course library and keep the semester organised.",
  keywords: ["Next.js", "CampusHub", "student productivity", "task manager", "App Router"],
  authors: [{ name: "Ahmad Mustafa Iqbal" }],
  openGraph: {
    title: "CampusHub",
    description: "Tasks, courses and deadlines in one calm dashboard.",
    type: "website",
    siteName: "CampusHub",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="shell">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
