import Link from "next/link";
import { publicationMeta } from "@/lib/publication";

export const metadata = publicationMeta("/pengajuan-sk", "Pengajuan SK Rayon | PMII UNPAM", "Status layanan pengajuan SK Rayon PMII UNPAM");

export default function Page() {
  return <section className="wrap blockSpace service">
    <p className="kicker">Layanan komisariat</p>
    <h1>Pengajuan SK Rayon</h1>
    <p className="standfirst">Komisariat masih mengembangkan layanan ini. Pengajuan SK Rayon melalui situs belum tersedia.</p>
    <Link className="action" href="/kontak">Kontak sekretariat</Link>
  </section>;
}
