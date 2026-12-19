import { Suspense } from "react";
import Link from "next/link";
import DocumentationCarousel from "@/components/DocumentationCarousel";
import { Albums, Arrow, Section, Stories } from "@/components/Editorial";
import { getArticles, getDocs } from "@/lib/content";
import { publicationMeta } from "@/lib/publication";

export const dynamic = "force-dynamic";
export const metadata = publicationMeta("/", "PMII Komisariat Universitas Pamulang", "Website resmi PMII Komisariat Universitas Pamulang");

export default function HomePage() {
  return <Suspense fallback={<div className="wrap blockSpace" role="status">Memuat beranda…</div>}>
    <FrontPage/>
  </Suspense>;
}

async function FrontPage() {
  const [articles, docs] = await Promise.all([getArticles(3), getDocs()]);
  return <>
    <section className="front">
      <div className="wrap">
        <div className="intro">
          <p className="kicker">Pergerakan Mahasiswa Islam Indonesia</p>
          <h1>PMII Komisariat<br/><em>Universitas Pamulang</em></h1>
          <p className="deck">Ruang kaderisasi mahasiswa Nahdliyin di Universitas Pamulang untuk mengkaji persoalan publik dan mengabdi kepada masyarakat.</p>
          <div className="choices">
            <Link className="action" href="/profil/sejarah">Kenali PMII <Arrow/></Link>
            <Link className="plainLink" href="/artikel">Baca artikel</Link>
          </div>
        </div>
      </div>
      <DocumentationCarousel slugs={docs.map(doc => doc.slug)}/>
    </section>
    <section className="wrap blockSpace">
      <Section title="Artikel terbaru" href="/artikel" link="Semua artikel"/>
      <Stories articles={articles} home/>
    </section>
    <section className="photoDesk blockSpace">
      <div className="wrap">
        <Section title="Dokumentasi kegiatan" href="/dokumentasi" link="Semua dokumentasi"/>
        <Albums docs={docs} home/>
      </div>
    </section>
    <section className="wrap closing blockSpace">
      <div><p className="kicker">PMII UNPAM</p><h2>Dzikir, Fikir, Amal Saleh</h2></div>
      <div><p>Ingin mengikuti kegiatan atau mengenal proses kaderisasi di Universitas Pamulang?</p>
        <Link className="textLink" href="/kontak">Hubungi sekretariat <Arrow/></Link>
      </div>
    </section>
  </>;
}
