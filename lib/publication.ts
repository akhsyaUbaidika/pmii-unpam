import type { Metadata } from "next";

export const storage = "https://mpwjmwrybukmjvbpqufm.supabase.co/storage/v1/object/public/uploads/";
export const emblem = storage + "1776857758133.webp";
export const email = "pmiiunpam@gmail.com";

export function publicationMeta(path: string, title: string, description: string, image?: string, type: "website" | "article" = "website"): Metadata {
  const url = new URL(path, "https://pmiiunpam.com").href;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type, title, description, url, locale: "id_ID",
      images: [{ url: image || storage + "1776794780855.webp" }],
    },
  };
}
