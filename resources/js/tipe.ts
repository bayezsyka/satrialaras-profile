export type Entri = {
    judul?: string | null;
    waktu?: string | null;
    teks?: string | null;
    butir?: (string | null)[] | null;
};

export type Bagian = {
    judul: string;
    jenis: 'narasi' | 'daftar' | 'entri' | 'linimasa';
    entri: Entri[];
};

export type Halaman = {
    slug: string;
    judul: string;
    pengantar: string | null;
    bagian: Bagian[];
};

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
    halaman: Halaman;
    sanggar: InformasiSanggar & { nama: string };
    seo: { judul: string; deskripsi: string; kanonis: string };
};

export type JenisKonten = 'layanan' | 'jadwal' | 'galeri' | 'video' | 'wawasan';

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

export type KontenPublik = Konten & { punya_isi: boolean };

export type Paginasi<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    prev_page_url: string | null;
    total: number;
};
