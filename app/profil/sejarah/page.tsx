import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Editorial";
import { emblem, publicationMeta } from "@/lib/publication";

export const metadata = publicationMeta("/profil/sejarah", "Sejarah PMII", "Sejarah Berdirinya PMII");

export default function SejarahPage() {
  return <article className="wrap blockSpace history">
    <div>
      <p className="kicker">Sejarah PMII</p>
      <h1>Pergerakan Mahasiswa Islam Indonesia</h1>
      <div className="reading">
        <p>PMII merupakan organisasi gerakan dan kaderisasi yang berlandaskan Islam Ahlussunnah Wal Jamaah. Berdiri sejak 17 April 1960 di Surabaya dan hingga kini eksis memberikan kontribusi bagi kemajuan bangsa dan negara.</p>
        <p>PMII Komisariat Universitas Pamulang lahir dari kebutuhan mahasiswa Nahdliyin di lingkungan kampus sebagai wadah kaderisasi, intelektual, dan pengabdian masyarakat.</p>
      </div>
      <Link className="textLink" href="/profil/struktur">Struktur pengurus komisariat <Arrow/></Link>
    </div>
    <Image src={emblem} alt="Lambang PMII" width={288} height={288}/>
  </article>;
}
