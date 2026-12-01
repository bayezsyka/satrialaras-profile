import { BagianPublik, JudulPublik, TataLetakPublik, TautanAksi, TautanLuar, whatsapp } from '../../komponen/publik';
import type { PropertiPublik } from '../../tipe';

export default function Profil(properti: PropertiPublik) {
    const { halaman, sanggar } = properti;
    const aksi = halaman.slug === 'wayang-santri'
        ? <TautanLuar href={whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin bertanya tentang pementasan Wayang Santri untuk acara saya.`)} tombol>Undang Wayang Santri</TautanLuar>
        : halaman.slug === 'ki-haryo'
            ? <TautanAksi href="/wayang-santri">Kenali Wayang Santri</TautanAksi>
            : <TautanAksi href="/kontak">Hubungi Sanggar</TautanAksi>;

    return (
        <TataLetakPublik {...properti}>
            <JudulPublik judul={halaman.judul} pengantar={halaman.pengantar}>{aksi}</JudulPublik>
            <div className="wadah alur-editorial">
                {halaman.bagian.map((bagian, nomor) => <BagianPublik key={nomor} bagian={bagian} />)}
            </div>
        </TataLetakPublik>
    );
}
