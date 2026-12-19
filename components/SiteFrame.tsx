"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { email, emblem } from "@/lib/publication";

const AdminFrame = dynamic(() => import("./AdminFrame"));
const pages = [
  ["/", "Beranda"], ["/profil/sejarah", "Sejarah"], ["/profil/struktur", "Struktur pengurus"],
  ["/artikel", "Artikel"], ["/dokumentasi", "Dokumentasi"], ["/kontak", "Kontak"],
  ["/pengajuan-sk", "Pengajuan SK Rayon"],
];

function Brand() {
  return <Link className="brand" href="/">
    <Image src={emblem} width={48} height={54} alt="" />
    <span>PMII UNPAM<small>Komisariat Universitas Pamulang</small></span>
  </Link>;
}

function Header({ path }: { path: string }) {
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  function close() {
    setMenu(false);
    setProfile(false);
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  function link([href, label]: string[]) {
    const current = path === href || path.startsWith(href + "/");
    return <Link key={href} href={href} onClick={close}
      aria-current={current ? "page" : undefined}
      className={href === "/pengajuan-sk" ? "action" : undefined}>{label}</Link>;
  }

  return <header className="mast">
    <div className="wrap bar">
      <Brand />
      <nav ref={bar} aria-label="Navigasi utama" onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (profile) {
          setProfile(false);
          trigger.current?.focus();
        } else if (menu) {
          close();
          toggle.current?.focus();
        }
      }}>
        <button ref={toggle} className="toggle" aria-expanded={menu} aria-controls="navigation"
          onClick={() => menu ? close() : setMenu(true)}>
          {menu ? "Tutup" : "Menu"}
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d={menu ? "M5 5L19 19M5 19L19 5" : "M2 6H22M2 12H22M2 18H22"} stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>
        <div id="navigation" className={menu ? "links opened" : "links"}>
          {link(pages[0])}
          <div className="profile" onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setProfile(false);
          }}>
            <button ref={trigger} aria-expanded={profile} aria-controls="profiles"
              className={path.startsWith("/profil/") ? "active" : undefined}
              onClick={() => setProfile(!profile)}>Profil
              <svg width="14" height="14" aria-hidden="true"><path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7"/></svg>
            </button>
            <div id="profiles" hidden={!profile}>{pages.slice(1,3).map(link)}</div>
          </div>
          {pages.slice(3).map(link)}
        </div>
      </nav>
    </div>
  </header>;
}

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/admin" || path.startsWith("/admin/")) return <AdminFrame>{children}</AdminFrame>;
  return <div className="publication">
    <a className="skip" href="#isi">Lewati navigasi</a>
    <Header key={path} path={path}/>
    <main id="isi" tabIndex={-1}>{children}</main>
    <footer className="foot">
      <div className="wrap">
        <div className="footNav">
          <Brand />
          <nav aria-label="Profil dan layanan">{[pages[1],pages[2],pages[6]].map(([href,label]) =>
            <Link href={href} key={href}>{label}</Link>)}</nav>
          <nav aria-label="Publikasi dan kontak">{pages.slice(3,6).map(([href,label]) =>
            <Link href={href} key={href}>{label}</Link>)}</nav>
          <div><strong>Sekretariat</strong><a href={"mailto:" + email}>{email}</a></div>
        </div>
        <p>© 2026 PMII Komisariat Universitas Pamulang</p>
      </div>
    </footer>
  </div>;
}
