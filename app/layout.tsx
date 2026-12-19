import "./globals.css";
import type { Metadata } from "next";
import SiteFrame from "@/components/SiteFrame";
import "./publication.css";

export const metadata: Metadata = {
  title: "PMII Komisariat Universitas Pamulang",
  description: "Website resmi PMII Komisariat Universitas Pamulang",
  openGraph: {
    type: "website",
    url: "https://pmiiunpam.com/",
    title: "PMII UNPAM",
    description: "Website resmi PMII Komisariat Universitas Pamulang",
    images: [
      {
        url: "https://mpwjmwrybukmjvbpqufm.supabase.co/storage/v1/object/public/uploads/1776794780855.webp",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="https://mpwjmwrybukmjvbpqufm.supabase.co/storage/v1/object/public/uploads/title.ico" />
      </head>
      <body className="bg-gray-50 text-gray-900">

        <SiteFrame>{children}</SiteFrame>

      </body>
    </html>
  );
}
