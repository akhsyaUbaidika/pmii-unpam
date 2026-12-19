import { cache } from "react";
import prisma from "@/lib/prisma";

export function getArticles(take?: number) {
  return prisma.article.findMany({
    take,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      image: true,
      category: true,
    },
  });
}

export function getDocs() {
  return prisma.documentation.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
    },
  });
}

// Share the detail query between metadata and page rendering in one request.
export const getArticle = cache((encodedSlug: string) =>
  prisma.article.findUnique({ where: { slug: decodeURIComponent(encodedSlug) } })
);

export const getDoc = cache((encodedSlug: string) =>
  prisma.documentation.findUnique({
    where: { slug: decodeURIComponent(encodedSlug) },
    include: { images: true },
  })
);
