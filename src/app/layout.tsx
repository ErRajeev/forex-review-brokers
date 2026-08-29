import Footer from "@/src/components/footer/Footer";
import Navbar from "@/src/components/navbar/Navbar";
import ScrollToTopComponent from "@/src/components/ui/scrollToTop/ScrollToTopComponent";
import type { Metadata } from "next";
import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forex Review Brokers",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NextAuthSessionProvider>
          <Toaster
            position="bottom-right"
            reverseOrder={false}
            toastOptions={{
              duration: 3000,
              removeDelay: 1000,
              style: {
                background: "var(--color-primary)",
                color: "#fff",
              },
            }}
          />
          <Navbar />
          {children}
          <Footer />
          <ScrollToTopComponent />
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
