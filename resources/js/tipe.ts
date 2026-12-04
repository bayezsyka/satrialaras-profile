export type JenisKonten = 'program' | 'jadwal' | 'galeri' | 'video' | 'wawasan';

export type InformasiSanggar = {
    semboyan: string;
    alamat: string;
    desa: string;
    kecamatan: string;
    kabupaten: string;
    narahubung: string;
    nomor_whatsapp: string;
    tampilan_whatsapp: string;
    email: string;
    instagram: string | null;
    tautan_instagram: string | null;
    twitter: string | null;
    tautan_twitter: string | null;
    facebook: string | null;
    tautan_facebook: string | null;
    keperluan: string[];
};

export type PropertiPublik = {
    slug: string;
    sanggar: InformasiSanggar & { nama: string };
    seo: {
        judul: string;
        deskripsi: string;
        kanonis: string;
        gambar: string;
        tipe?: 'article';
        tanggal_terbit?: string | null;
    };
};

export type Konten = {
    slug: string;
    judul: string;
    kategori: string | null;
    ringkasan: string | null;
    isi: string | null;
    tanggal: string | null;
    lokasi: string | null;
    format: string | null;
    lakon: string | null;
    cocok_untuk: string[] | null;
    keunggulan: string[] | null;
    kebutuhan: string[] | null;
    ajakan: string | null;
    foto: string | null;
    teks_alternatif: string | null;
    tautan: string | null;
};

export type KontenPublik = Konten;

export type Artikel = Pick<Konten, 'slug' | 'judul' | 'kategori' | 'ringkasan' | 'foto' | 'teks_alternatif'> & {
    penulis: string | null;
    tanggal_terbit: string | null;
};

export type Paginasi<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    prev_page_url: string | null;
    total: number;
};

export type LinimasaItem = {
    periode: string;
    judul: string;
    keterangan: string;
};

export type PilarItem = {
    judul: string;
    deskripsi: string;
    ikon: 'budaya' | 'dakwah' | 'inovasi' | 'edukasi';
};
