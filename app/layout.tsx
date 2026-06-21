import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hollow — Private mail infrastructure",
  description:
    "Mailbox provisioning and API access for unknownaged.xyz, built on Mailcow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased font-sans bg-bg text-text`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
