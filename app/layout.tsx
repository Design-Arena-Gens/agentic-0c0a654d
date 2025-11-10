import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K8s Manager - Kubernetes Deployment Platform",
  description: "On-premise Kubernetes deployment and management platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
