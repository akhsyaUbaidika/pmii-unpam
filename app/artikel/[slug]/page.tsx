import { notFound } from "next/navigation";
import Link from "next/link";
import { Arrow, Photo, ReadingText } from "@/components/Editorial";
import { getArticle } from "@/lib/content";
import { publicationMeta } from "@/lib/publication";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getArticle(slug);
  if (!item) return { title: "Artikel tidak ditemukan" };
  return publicationMeta("/artikel/" + encodeURIComponent(item.slug), item.title,
    item.excerpt, item.image, "article");
}

export default async function DetailArtikel({ params }: Props) {
  const { slug } = await params;
  const item = await getArticle(slug);
  if (!item) notFound();

  return <article className="wrap detail">
    <Link href="/artikel" className="textLink"><Arrow back/>Semua artikel</Link>
    <header>
      <p className="kicker">{item.category}</p>
      <h1>{item.title}</h1>
      {item.excerpt && <p className="standfirst">{item.excerpt}</p>}
      <p className="byline">Oleh <strong>{item.authorName}</strong>
        <time dateTime={item.publishedAt.toISOString()}>
          {item.publishedAt.toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })}
        </time>
      </p>
    </header>
    {item.image && <a href={item.image} aria-label="Buka gambar sampul ukuran asli">
      <Photo src={item.image} alt={item.title} lead full/>
    </a>}
    <ReadingText content={item.content}/>

    <Link className="textLink" href="/artikel"><Arrow back/>Kembali ke daftar artikel</Link>
  </article>;
}
