"use client";
import Image from "next/image";
import { useRef, useState } from "react";

import { storage } from "@/lib/publication";

const pengurus = [
    {
        nama: "M. Yusuf Febrio",
        jabatan: "Ketua Umum",
        img: "struktur1.webp",
    },
    {
        nama: "Muhana Aydin",
        jabatan: "Sekretaris Umum",
        img: "struktur2.webp",
    },
    {
        nama: "Adi Hidayat",
        jabatan: "Bendahara Umum",
        img: "struktur3.webp",
    },
    {
        nama: "Alis Lisnawati",
        jabatan: "Wakil Bendahara",
        img: "struktur4.webp",
    },
    {
        nama: "Fahmi AL-Ahyar",
        jabatan: "Ketua Bidang 1",
        img: "struktur5.webp",
    },
    {
        nama: "Haris",
        jabatan: "Ketua Bidang 2",
        img: "default-user.webp",
    },
    {
        nama: "Masyhuril Pranata",
        jabatan: "Ketua Bidang 3",
        img: "struktur7.webp",
    },
    {
        nama: "M. Nurul Faqih",
        jabatan: "Sekretaris Bidang 1",
        img: "struktur8.webp",
    },
    {
        nama: "Berliana Silvia Qairha",
        jabatan: "Sekretaris Bidang 2",
        img: "struktur9.webp",
    },
    {
        nama: "Muhamad Azharudin",
        jabatan: "Sekretaris Bidang 3",
        img: "struktur10.webp",
    },
    {
        nama: "Akhsya Ubaidika Elghozi",
        jabatan: "Kepala Biro Kaderisasi",
        img: "struktur11.webp",
    },
    {
        nama: "Hafizah Arasya",
        jabatan: "Kepala Biro KOMDIGI",
        img: "struktur12.webp",
    },
    {
        nama: "Hadriansyah",
        jabatan: "Kepala Biro Keagamaan",
        img: "default-user.webp",
    },
    {
        nama: "Akhmad Alvi Sahri",
        jabatan: "Kepala Biro K3",
        img: "struktur14.webp",
    },
];

export default function StrukturClient() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(pengurus[0]);

  return <>
    <ul className="roster">{pengurus.map(person =>
      <li key={person.nama}>
        <button aria-haspopup="dialog" onClick={() => {
          setSelected(person);
          dialog.current?.showModal();
        }}>
          <Image src={storage + person.img} width={360} height={450} alt=""
            sizes="(max-width: 680px) 45vw, (max-width: 990px) 30vw, 290px"/>
          <strong>{person.nama}</strong>
          <span>{person.jabatan}</span>
        </button>
      </li>)}</ul>
    <dialog ref={dialog} aria-labelledby="person-name" onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div>
        <Image src={storage + selected.img} width={480} height={600} alt=""/>
        <strong id="person-name">{selected.nama}</strong>
        <span>{selected.jabatan}</span>
        <button className="action" onClick={() => dialog.current?.close()}>Tutup</button>
      </div>
    </dialog>
  </>;
}
