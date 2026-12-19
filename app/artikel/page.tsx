import { Stories, PageTitle } from "@/components/Editorial";
import { getArticles } from "@/lib/content";
import { publicationMeta } from "@/lib/publication";

export const dynamic = "force-dynamic";
export const metadata = publicationMeta("/artikel", "Artikel PMII UNPAM", "Kumpulan artikel kader PMII UNPAM");

export default async function ArtikelPage() {
  const articles = await getArticles();
  return <section className="wrap blockSpace">
    <PageTitle label="Tulisan kader" title="Artikel"/>
    <Stories articles={articles}/>
  </section>;
}
