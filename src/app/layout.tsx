import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Kernel Sphere",
  description: "Kernel Sphere is a DOM-native automation platform for developers.",
  icons: {
    icon: "/logo/Fav-icon.jpg",
    shortcut: "/logo/Fav-icon.jpg",
    apple: "/logo/Logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-black antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
