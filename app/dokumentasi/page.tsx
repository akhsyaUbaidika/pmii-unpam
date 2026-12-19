import { Albums, PageTitle } from "@/components/Editorial";
import { getDocs } from "@/lib/content";
import { publicationMeta } from "@/lib/publication";

export const dynamic = "force-dynamic";
export const metadata = publicationMeta("/dokumentasi", "Dokumentasi PMII UNPAM", "Kumpulan dokumentasi kegiatan PMII UNPAM");

export default async function DokumentasiPage() {
  const docs = await getDocs();
  return <section className="wrap blockSpace">
    <PageTitle label="Arsip kegiatan" title="Dokumentasi"/>
    <Albums docs={docs}/>
  </section>;
}
