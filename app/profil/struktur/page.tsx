import { PageTitle } from "@/components/Editorial";
import { publicationMeta } from "@/lib/publication";
import StrukturClient from "./StrukturClient";

export const metadata = publicationMeta("/profil/struktur", "Struktur Pengurus PMII UNPAM 2026", "Struktur Kepengurusan PMII UNPAM 2026");

export default function Page() {
  return <section className="wrap blockSpace">
    <PageTitle label="Komisariat Universitas Pamulang · 2026" title="Struktur pengurus"/>
    <StrukturClient/>
  </section>;
}
