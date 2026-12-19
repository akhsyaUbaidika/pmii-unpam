"use client";

export default function ContentError({ reset }: { reset: () => void }) {
  return <section className="wrap blockSpace" role="alert">
    <h1>Halaman belum bisa dimuat</h1>
    <p className="notice">Coba muat ulang halaman ini. Jika masalah berlanjut, hubungi sekretariat.</p>
    <button className="action" onClick={reset}>Muat ulang</button>
  </section>;
}
