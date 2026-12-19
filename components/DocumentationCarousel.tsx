"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { storage } from "@/lib/publication";

const photos = [
  ["1776857584165", "Pelantikan pengurus rayon", "selamat-atas-dilantiknya-pengurus-rayon-pmii-komisariat-universitas-pamulang"],
  ["1776852195893", "Diskusi publik dan pelantikan raya", "diskusi-publik-&-pelantikan-raya-pengurus-rayon-pmii-komnivpam"],
  ["1776857161837", "Diskusi publik PMII UNPAM", "diskusi-publik-&-pelantikan-raya-pengurus-rayon-pmii-komnivpam"],
];

export default function DocumentationCarousel({ slugs }: { slugs: string[] }) {
  const [index, setIndex] = useState(0);
  const [image, label, slug] = photos[index];
  return <div className="pressPhoto" role="group" aria-label="Foto kegiatan">
    <Image src={storage + image + ".webp"} alt={label} fill sizes="(max-width: 760px) 100vw, 63vw"
      loading="eager" fetchPriority={index === 0 ? "high" : "auto"}/>
    <div className="photoBar">
      <Link href={slugs.includes(slug) ? "/dokumentasi/" + slug : "/dokumentasi"} aria-live="polite">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true">
          <path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/>
        </svg>{label}
      </Link>
      <div className="switches">
        {[-1,1].map(step => <button key={step} aria-label={step < 0 ? "Foto sebelumnya" : "Foto berikutnya"}
          onClick={() => setIndex((index + step + photos.length) % photos.length)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={step < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}/>
          </svg>
        </button>)}
      </div>
    </div>
  </div>;
}
