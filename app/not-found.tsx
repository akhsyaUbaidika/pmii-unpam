import Link from "next/link";

export default function NotFound() {
  return <section className="wrap blockSpace">
    <p className="kicker">404</p>
    <h1>Halaman tidak ditemukan</h1>
    <p className="notice">Periksa alamat halaman atau cari kembali dari beranda.</p>
    <Link className="action" href="/">Ke beranda</Link>
  </section>;
}
