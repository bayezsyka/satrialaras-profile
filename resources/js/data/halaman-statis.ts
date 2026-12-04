import type { JenisKonten, LinimasaItem, PilarItem } from '../tipe';

export const dataBeranda = {
    hero: {
        judulAwal: 'Merawat Wayang,',
        judulAksen: 'Menghidupkan Tuntunan',
        pengantar:
            'Sanggar Putra Satria Laras menjaga tradisi pedalangan Tegal melalui pementasan, dakwah budaya, edukasi, dan karya digital yang dekat dengan lintas generasi.',
        aksiUtama: { label: 'Kenali Wayang Santri', href: '/wayang-santri' },
        aksiSekunder: { label: 'Hubungi Sanggar', href: '/kontak' },
    },
    panggung: {
        judul: 'Wayang Santri',
        ringkasan: 'Panggung dakwah budaya yang egaliter, humoris, dan membumi dari Desa Bengle.',
        sorotan: [
            { label: 'Format', nilai: 'Tontonan dan Tuntunan' },
            { label: 'Fokus', nilai: 'Pementasan dan Edukasi' },
        ],
    },
    faktaUtama: [
        { label: 'Berbasis di Tegal', nilai: 'Desa Bengle', keterangan: 'Ruang budaya yang tumbuh dari akar masyarakat pesisiran.' },
        { label: 'Format Unggulan', nilai: 'Wayang Santri', keterangan: 'Dakwah budaya yang egaliter, lucu, dan solutif.' },
        { label: 'Inovasi Musik', nilai: 'Laras Abu Nawas', keterangan: 'Penalaan gamelan yang menjembatani tradisi Jawa dan sholawat.' },
        { label: 'Diplomasi Budaya', nilai: 'The Walisongo', keterangan: 'Dokumenter wayang untuk Museum Aga Khan, Toronto, Kanada.' },
    ],
    tentangRingkas: {
        judul: 'Ruang pengabdian budaya di Desa Bengle',
        teks: 'Sanggar Putra Satria Laras lahir sebagai ruang pengabdian budaya di Desa Bengle, tempat wayang dirawat sebagai seni, tuntunan, dan warisan yang terus ditumbuhkan.',
    },
    pilar: [
        {
            judul: 'Pelestarian Budaya',
            deskripsi: 'Sanggar menjadi ruang belajar, produksi, dan perlindungan wayang agar tetap hidup dalam keseharian masyarakat.',
            ikon: 'budaya',
        },
        {
            judul: 'Dakwah yang Membumi',
            deskripsi: 'Wayang dipakai sebagai medium tuntunan yang santun, dekat, dan mudah diterima oleh lintas usia.',
            ikon: 'dakwah',
        },
        {
            judul: 'Inovasi Pementasan',
            deskripsi: 'Tradisi dipertemukan dengan humor, kritik sosial, musik baru, dan format digital tanpa kehilangan marwah.',
            ikon: 'inovasi',
        },
        {
            judul: 'Edukasi Generasi Muda',
            deskripsi: 'Regenerasi dibangun lewat pelatihan, kunjungan, riset, serta pengenalan tokoh dan lakon yang relevan dengan zaman.',
            ikon: 'edukasi',
        },
    ] satisfies PilarItem[],
    jejakUnggulan: [
        {
            judul: 'Laras Abu Nawas',
            kategori: 'Inovasi Musikal',
            teks: 'Warna penalaan gamelan dengan nuansa Timur Tengah agar selaras dengan lantunan sholawat di panggung Wayang Santri.',
            href: '/wayang-santri',
            tautanLabel: 'Pelajari Wayang Santri',
        },
        {
            judul: 'Dokumenter The Walisongo',
            kategori: 'Diplomasi Budaya',
            teks: 'Keterlibatan sanggar dalam produksi dokumenter wayang The Walisongo untuk Museum Aga Khan di Toronto, Kanada.',
            href: '/tentang',
            tautanLabel: 'Baca perjalanan sanggar',
        },
    ],
};

export const dataTentang = {
    judul: 'Tentang Sanggar',
    pengantar:
        'Sanggar Putra Satria Laras lahir sebagai ruang pengabdian budaya di Desa Bengle, tempat wayang dirawat sebagai seni, tuntunan, dan warisan yang terus ditumbuhkan.',
    sejarah: [
        'Sanggar Putra Satria Laras berpusat di Jalan Projosumarto II Nomor 1, Desa Bengle, Kecamatan Talang, Kabupaten Tegal.',
        'Sanggar ini berdiri sebagai bentuk pengabdian budaya sekaligus amal jariyah bagi almarhum Ki Enthus Susmono, dengan keyakinan bahwa wayang bukan hanya tontonan, tetapi juga tuntunan.',
        'Di dalamnya, kegiatan pelestarian tidak berhenti pada panggung. Sanggar juga menjadi ruang pembelajaran, produksi, dokumentasi, dan percakapan kebudayaan yang relevan dengan persoalan masyarakat hari ini.',
    ],
    filosofi: {
        judul: 'Amal jariyah dan pengabdian budaya',
        teks: 'Sanggar dibangun dengan kesadaran bahwa warisan kebudayaan tidak cukup dikenang. Ia harus dipelihara, dimainkan, diajarkan, dan diperjuangkan agar terus memberi manfaat. Karena itu, setiap pementasan, latihan, dan karya digital diposisikan sebagai bentuk pengabdian yang menghadirkan nilai bagi masyarakat.',
    },
    peran: [
        'Produksi wayang dan pengembangan lakon',
        'Pelatihan dan pembelajaran dasar pedalangan',
        'Pementasan budaya untuk ruang publik dan keagamaan',
        'Rumah Wayang 2 sebagai ruang edukasi dan dialog budaya',
        'Perlindungan, pendokumentasian, dan pelestarian wayang',
    ],
    linimasa: [
        {
            periode: 'Masa pandemi',
            judul: 'Peresmian sederhana dan pijakan awal',
            keterangan: 'Sanggar mulai diteguhkan secara sederhana sebagai rumah budaya yang membuka jalan bagi pemulihan aktivitas seni di tengah keterbatasan.',
        },
        {
            periode: 'Tahap penguatan',
            judul: 'Wayang Santri menjadi identitas utama',
            keterangan: 'Format pementasan yang memadukan dakwah Islam, humor, kritik sosial, dan kearifan lokal dikuatkan sebagai wajah sanggar.',
        },
        {
            periode: 'Tahap produksi',
            judul: 'Produksi dan edukasi budaya',
            keterangan: 'Program pelatihan, kunjungan budaya, dokumentasi pementasan, dan kerja sama pengetahuan mulai dibangun lebih terstruktur.',
        },
        {
            periode: 'Tahap diplomasi',
            judul: 'Kolaborasi dokumenter The Walisongo',
            keterangan: 'Sanggar terlibat dalam dokumenter wayang The Walisongo untuk Museum Aga Khan, Toronto, Kanada, sebagai jembatan diplomasi budaya.',
        },
        {
            periode: 'Arah kebijakan',
            judul: 'Desa Bangga Budaya',
            keterangan: 'Penguatan peran budaya lokal diarahkan untuk mendukung ekosistem seni desa, partisipasi masyarakat, dan keberlanjutan seniman.',
        },
    ] satisfies LinimasaItem[],
    muruah: {
        judul: 'Muruah Sanggar',
        teks: 'Muruah Sanggar Putra Satria Laras bertumpu pada kesetiaan terhadap nilai, bukan pada kemegahan permukaan. Sanggar menjaga cara pandang bahwa kesenian harus tetap beradab, berpihak pada masyarakat, dan mampu berbicara dengan zaman tanpa kehilangan akar. Dari panggung kecil hingga forum kebudayaan, marwah itu dirawat melalui disiplin berkarya, kesantunan bertutur, dan keberanian membaca kenyataan sosial.',
    },
};

export const dataKiHaryo = {
    judul: 'Ki Haryo Susilo Enthus Susmono',
    pengantar:
        'Dalang Wayang Santri, pelestari budaya, pemikir pementasan, dan Ketua Dewan Kebudayaan Daerah Kabupaten Tegal periode 2025-2030.',
    biografi: [
        'Perjalanan Ki Haryo Susilo Enthus Susmono bersentuhan dengan dunia pedalangan sejak masa kecil. Lingkungan keluarga menanamkan kedekatan dengan wayang, tetapi jalannya tidak dibangun secara tergesa-gesa.',
        'Dalam satu fase, ia sempat berjarak dari panggung. Pengalaman itu justru mempertemukannya dengan disiplin lain seperti teater dan perkusi, yang kelak memperkaya sensitivitas artistiknya terhadap ritme, humor, dan komunikasi dengan penonton.',
        'Setelah wafatnya Ki Enthus Susmono, Ki Haryo kembali menapaki dunia pedalangan dengan lebih sadar. Ia menemukan identitas pementasannya melalui Wayang Santri, sebuah format yang humanis, egaliter, dan terbuka terhadap dialog dengan masyarakat.',
    ],
    jejak: [
        {
            periode: 'Masa kecil',
            judul: 'Bersinggungan dengan pedalangan',
            keterangan: 'Tradisi wayang hadir bukan sebagai wacana jauh, tetapi sebagai pengalaman hidup yang akrab sejak dini.',
        },
        {
            periode: 'Fase jeda',
            judul: 'Sempat vakum dari panggung',
            keterangan: 'Jarak dari pedalangan memberi ruang untuk melihat kebudayaan secara lebih luas dan matang.',
        },
        {
            periode: 'Fase pembelajaran',
            judul: 'Belajar dari teater dan perkusi',
            keterangan: 'Kepekaan dramatik, tempo, dan kedekatan dengan penonton dibentuk lewat pengalaman artistik lintas medium.',
        },
        {
            periode: 'Fase kembali',
            judul: 'Kembali ke pedalangan setelah wafat Ki Enthus Susmono',
            keterangan: 'Panggung ditempuh lagi sebagai jalan pengabdian budaya yang tenang, berimbang, dan bertanggung jawab.',
        },
        {
            periode: 'Kini',
            judul: 'Menemukan identitas lewat Wayang Santri',
            keterangan: 'Ki Haryo menguatkan format pementasan yang membaurkan nilai agama, kritik sosial, dan humor dengan pendekatan yang membumi.',
        },
    ] satisfies LinimasaItem[],
    gayaPementasan: [
        'Egaliter dalam berinteraksi dengan penonton',
        'Humoris tanpa kehilangan bobot pesan',
        'Solutif dalam membaca persoalan sosial',
        'Dekat dengan masyarakat dan bahasa keseharian',
        'Menyentuh isu sosial, agama, budaya, dan kehidupan sehari-hari',
    ],
    peranKebudayaan: [
        'Ketua Dewan Kebudayaan Daerah Kabupaten Tegal periode 2025-2030',
        'Penggerak gagasan Desa Bangga Budaya',
        'Pendorong kesejahteraan seniman lokal dan ekosistem seni desa',
        'Pendukung edukasi karawitan, pedalangan, dan regenerasi budaya',
    ],
};

export const dataWayangSantri = {
    judul: 'Wayang Santri: Tontonan yang Menjadi Tuntunan',
    pengantar:
        'Wayang Santri memadukan wayang, dakwah Islam, humor, kritik sosial, dan kearifan lokal untuk menghadirkan pementasan yang akrab dengan masyarakat.',
    gagasan: [
        'Bagi Sanggar Putra Satria Laras, Wayang Santri bukan sekadar format pertunjukan baru. Ia adalah cara membaca zaman tanpa memutus hubungan dengan tradisi.',
        'Pementasan ini menghadirkan dakwah yang cair, egaliter, lucu, dan solutif. Isu sosial, keagamaan, dan persoalan masyarakat kontemporer dibawa ke panggung dengan bahasa yang dekat, sehingga pesan tidak berhenti sebagai tontonan, melainkan bergerak menjadi tuntunan.',
    ],
    tokoh: [
        {
            nama: 'Lupit',
            watak: 'Teduh dan Bijaksana',
            deskripsi: 'Lupit menghadirkan sisi tuntunan yang tenang. Ia memosisikan kebijaksanaan sebagai jalan untuk memecahkan persoalan tanpa meninggalkan adab.',
            ciri: [
                'Melambangkan kelembutan',
                'Bijaksana dan matang',
                'Mewakili watak santri yang teduh',
                'Sopan dan mengayomi',
            ],
        },
        {
            nama: 'Slenteng',
            watak: 'Kritis dan Spontan',
            deskripsi: 'Slenteng membawa energi kritik, spontanitas, dan kelincahan. Wataknya menunjukkan bahwa perbedaan bisa menjadi jalan saling menyempurnakan.',
            ciri: [
                'Cerdas dan tangkas membaca situasi',
                'Ceplas-ceplos dan terus terang',
                'Kritis terhadap kenyataan',
                'Menjadi pasangan dialektis bagi Lupit',
            ],
        },
    ],
    larasAbuNawas: {
        judul: 'Laras Abu Nawas',
        deskripsi:
            'Laras Abu Nawas adalah inovasi penalaan gamelan dengan nuansa Timur Tengah agar selaras dengan sholawat. Ia mempertemukan warna Jawa dan identitas Islam secara musikal, menjadikan pertunjukan Wayang Santri memiliki atmosfer yang khas.',
    },
    instrumen: [
        { kelompok: 'Gamelan Jawa', daftar: ['Demung', 'Saron', 'Bonang', 'Gong', 'Ketuk'] },
        { kelompok: 'Identitas Islam', daftar: ['Bedug', 'Rebana'] },
        { kelompok: 'Ritmis', daftar: ['Kendang Jaipong'] },
        { kelompok: 'Modern', daftar: ['Alat musik elektrik'] },
    ],
    lakon: ['Murid Murtad', 'Belangtuton', 'Santri Suci', 'Lupit Ngaji', 'Lupit Kembar', 'Bedug Asmara'],
    tokohViral: {
        judul: 'Wayang Tokoh Viral',
        deskripsi:
            'Wayang Tokoh Viral dikembangkan sebagai inovasi agar wayang tetap terhubung dengan percakapan generasi muda. Figur publik, atlet, musisi, selebritas, dan tokoh yang akrab di ruang digital diolah menjadi medium pembacaan zaman, bukan sekadar sensasi.',
    },
};

export const tajukKatalog: Record<JenisKonten | 'kontak', { judul: string; pengantar?: string }> = {
    program: {
        judul: 'Program Sanggar',
        pengantar: 'Ragam program pementasan, dakwah budaya, sinema, edukasi, dan kolaborasi kebudayaan bersama Sanggar Putra Satria Laras.',
    },
    jadwal: {
        judul: 'Agenda Pementasan',
        pengantar: 'Jadwal pementasan mendatang serta arsip kegiatan Sanggar Putra Satria Laras.',
    },
    galeri: {
        judul: 'Galeri Dokumentasi',
        pengantar: 'Rekaman visual pementasan, tokoh wayang, dan aktivitas edukasi budaya di sanggar.',
    },
    video: {
        judul: 'Sinema dan Video',
        pengantar: 'Kumpulan lakon, dokumentasi panggung, dan karya sinema Wayang Santri.',
    },
    wawasan: {
        judul: 'Wawasan Budaya',
        pengantar: 'Catatan mengenai Wayang Santri, Laras Abu Nawas, dan kehidupan kebudayaan Tegal.',
    },
    kontak: {
        judul: 'Hubungi Sanggar',
        pengantar: 'Saluran resmi untuk undangan pementasan, kunjungan edukasi, riset, dan kerja sama kebudayaan.',
    },
};
