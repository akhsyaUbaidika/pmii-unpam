import { email, publicationMeta } from "@/lib/publication";
import { PageTitle } from "@/components/Editorial";

export const metadata = publicationMeta("/kontak", "Kontak PMII UNPAM", "Alamat dan email Sekretariat PMII Komisariat Universitas Pamulang");

export default function KontakPage() {
  return <section className="wrap blockSpace">
    <PageTitle title="Kontak" label="PMII UNPAM"/>
    <div className="contact">
      <div>
        <h2>Sekretariat</h2>
        <p>Hubungi sekretariat PMII Komisariat Universitas Pamulang untuk informasi kegiatan, kaderisasi, dan kolaborasi.</p>
        <address>
          <a className="textLink" href={"mailto:" + email}>{email}</a>
          <p>Pamulang, Jl. Pajajaran, Pamulang Bar., Kec. Pamulang, Kota Tangerang Selatan, Banten 15417</p>
          <a className="textLink" href="https://maps.app.goo.gl/tjQuJptgUjvGmWdJA" target="_blank" rel="noopener noreferrer">Buka di Google Maps (tab baru)</a>
        </address>
      </div>
      <iframe title="Peta Sekretariat PMII UNPAM" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d495.6783071326537!2d106.73812197166842!3d-6.338771010103707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ef5deac0b715%3A0xbc3b4ccb3d11e6aa!2sSekretariat%20PMII%20Unpam!5e0!3m2!1sid!2sid!4v1770736950525!5m2!1sid!2sid" width="640" height="400" loading="lazy"/>
    </div>
  </section>;
}
