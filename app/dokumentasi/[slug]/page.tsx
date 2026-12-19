import { notFound } from "next/navigation";
import Link from "next/link";
import { Arrow, Photo, ReadingText } from "@/components/Editorial";
import { getDoc } from "@/lib/content";
import { publicationMeta } from "@/lib/publication";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getDoc(slug);
  if (!item) return { title: "Dokumentasi tidak ditemukan" };
  return publicationMeta("/dokumentasi/" + encodeURIComponent(item.slug), item.title,
    item.content.slice(0, 150) || "Dokumentasi kegiatan PMII UNPAM", item.coverImage);
}

export default async function DetailDokumentasi({ params }: Props) {
  const { slug } = await params;
  const item = await getDoc(slug);
  if (!item) notFound();

  return <article className="wrap detail">
    <Link href="/dokumentasi" className="textLink"><Arrow back/>Semua dokumentasi</Link>
    <header>

      <h1>{item.title}</h1>

    </header>
    {item.coverImage && <a href={item.coverImage} aria-label="Buka gambar sampul ukuran asli">
      <Photo src={item.coverImage} alt={item.title} lead full/>
    </a>}
    <ReadingText content={item.content}/>
    {item.images.length > 0 && <section className="gallery">
      <h2>Galeri kegiatan</h2>
      <div>{item.images.map((image, i) =>
        <a href={image.imageUrl} key={image.id}>
          <Photo src={image.imageUrl} alt={item.title + ", foto " + (i + 1)} full/>
        </a>)}</div>
    </section>}
    <Link className="textLink" href="/dokumentasi"><Arrow back/>Kembali ke daftar dokumentasi</Link>
  </article>;
}
