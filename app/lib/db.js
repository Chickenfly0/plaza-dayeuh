import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vocchdmjzkuehordnkzs.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvY2NoZG1qemt1ZWhvcmRua3pzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQwNjI5NDYsImV4cCI6MjA5OTYzODk0Nn0.7SLYJNqrg8mfv0NHKz3Msz9eHpAvZvKuB0b34QhZlnU';

export const supabase = typeof window !== 'undefined' ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

export const DEFAULT_MERCHANTS = [
  {
    id: 1,
    name: "Kopi Robusta Gunung Surian",
    verified: true,
    logo: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150",
    banner: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
    desc: "Diproduksi langsung oleh kelompok tani hutan Gunung Surian, Dayeuhluhur. Cita rasa robusta murni dengan karakter aroma earthy yang tebal khas tanah pegunungan Cilacap Barat.",
    address: "Dusun Surian, RT 02 / RW 04, Desa Bingkeng, Kec. Dayeuhluhur, Cilacap",
    whatsapp: "6282123456789",
    email: "robusta.surian@gmail.com",
    instagram: "@robustasurian_kopi",
    rating: 4.9,
    reviews: 84,
    category: "Makanan & Minuman"
  },
  {
    id: 2,
    name: "Sale Pisang Ambon Lidah",
    verified: true,
    logo: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=150",
    banner: "https://images.unsplash.com/photo-1528822855841-e8214f0f0f49?w=800",
    desc: "Camilan sale pisang tradisional olahan garing dari pisang ambon pilihan terbaik di area perkebunan Cibeet. Bertekstur legit manis alami.",
    address: "Jl. Diponegoro No. 84, Desa Dayeuhluhur, Kec. Dayeuhluhur, Cilacap",
    whatsapp: "6285398765432",
    email: "saleproduksi@dayeuhluhur.id",
    instagram: "@salelidah_dayeuhluhur",
    rating: 4.8,
    reviews: 142,
    category: "Makanan & Minuman"
  },
  {
    id: 3,
    name: "Kerajinan Anyaman Bambu Bingkeng",
    verified: true,
    logo: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=150",
    banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    desc: "Spesialis pembuat perlengkapan rumah tangga estetik ramah lingkungan dari anyaman serat bambu alami berkualitas tinggi.",
    address: "Kampung Adat, Desa Bingkeng, Kec. Dayeuhluhur, Cilacap",
    whatsapp: "6287755554444",
    email: "bamboocraft.bingkeng@gmail.com",
    instagram: "@bambubingkeng_craft",
    rating: 4.7,
    reviews: 46,
    category: "Kerajinan"
  },
  {
    id: 4,
    name: "Batik Wijayakusuma Khas Dayeuhluhur",
    verified: true,
    logo: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=150",
    banner: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=800",
    desc: "Karya wastra batik tulis premium bermotif kembang Wijayakusuma berpadu dengan ornamen sungai Cibeet.",
    address: "Griya Batik Lestari, Desa Matenggeng, Kec. Dayeuhluhur, Cilacap",
    whatsapp: "6289911112222",
    email: "batik.dayeuhluhur@yahoo.com",
    instagram: "@batik_dayeuhluhur",
    rating: 5.0,
    reviews: 28,
    category: "Fashion"
  }
];

export const DEFAULT_PRODUCTS = [
  {
    id: 101,
    merchantId: 1,
    name: "Kopi Robusta Pegunungan Premium 250gr",
    price: 35000,
    category: "Makanan & Minuman",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400",
    desc: "Bubuk kopi Robusta murni premium yang diroasting oleh roaster berpengalaman. Memiliki rasa strong pahit yang legit beraroma rempah pegunungan Dayeuhluhur.",
    dateAdded: "2026-07-01",
    shopeeLink: "https://shopee.co.id",
    tokopediaLink: "https://tokopedia.com"
  },
  {
    id: 102,
    merchantId: 2,
    name: "Sale Pisang Ambon Khas Dayeuhluhur - Box 500g",
    price: 25000,
    category: "Makanan & Minuman",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=400",
    desc: "Sale pisang olahan legendaris berbalut tepung renyah beraroma khas margarin mentega. Sangat pas untuk suguhan keluarga.",
    dateAdded: "2026-07-02",
    shopeeLink: "https://shopee.co.id",
    tokopediaLink: ""
  },
  {
    id: 103,
    merchantId: 3,
    name: "Keranjang Estetik Rotan Bambu Alami",
    price: 75000,
    category: "Kerajinan",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=400",
    desc: "Keranjang multifungsi berdiameter 30cm untuk dekorasi kamar mandi, tempat baju kotor, maupun organizer mainan anak. Kuat, kokoh, dan anti jamur.",
    dateAdded: "2026-07-03",
    shopeeLink: "",
    tokopediaLink: ""
  },
  {
    id: 104,
    merchantId: 4,
    name: "Kain Batik Tulis Motif Wijayakusuma 2 Meter",
    price: 185000,
    category: "Fashion",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600",
    desc: "Batik tulis eksklusif dengan pola perpaduan geometris modern dan ikonik bunga Wijayakusuma.",
    dateAdded: "2026-07-04",
    shopeeLink: "https://shopee.co.id",
    tokopediaLink: "https://tokopedia.com"
  },
  {
    id: 105,
    merchantId: 1,
    name: "Coffee Beans Robusta Medium Roast 500gr",
    price: 65000,
    category: "Makanan & Minuman",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
    desc: "Biji kopi sangrai utuh berukuran besar dan seragam cocok bagi Anda penikmat racikan kopi manual brew.",
    dateAdded: "2026-07-05",
    shopeeLink: "",
    tokopediaLink: ""
  }
];

export const DEFAULT_COMMENTS = [
  { id: 1, productId: 101, name: "Asep Setiawan", rating: 5, text: "Kopi terbaik! Aromanya harum sekali, sangat cocok diminum pagi hari.", date: "2026-07-10" },
  { id: 2, productId: 101, name: "Yanti Marlina", rating: 4, text: "Rasa kopinya mantap, pengiriman ke Desa Matenggeng juga cepat.", date: "2026-07-12" },
  { id: 3, productId: 102, name: "Siti Nurjanah", rating: 5, text: "Sale pisangnya manis legit alami, anak-anak suka sekali.", date: "2026-07-11" },
  { id: 4, productId: 103, name: "Karsan", rating: 5, text: "Keranjangnya rapi dan kuat. Digunakan untuk dekorasi ruang tamu sangat estetik.", date: "2026-07-08" },
  { id: 5, productId: 104, name: "Lilis Sumiati", rating: 5, text: "Motif batik Wijayakusumanya sangat cantik dan kainnya halus dingin.", date: "2026-07-09" }
];

export const DEFAULT_PROMOS = [
  {
    title: "EKATALOG DAN EKOSISTEM DIGITAL UMKM",
    subtitle: "Ekosistem Digital Inklusif Kecamatan Dayeuhluhur",
    description: "Sinergi digital pemuda bersama karang taruna Cilacap Barat.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    buttonText: "Daftar Usaha",
    page: "register"
  },
  {
    title: "KOPI ROBUSTA GUNUNG SURIAN",
    subtitle: "Otentik & Alami Dari Ketinggian Cilacap Barat",
    description: "Cita rasa robusta beraroma rempah pegunungan terbaik.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200",
    buttonText: "Beli Kopi",
    page: "catalog"
  },
  {
    title: "KRIYA ANYAMAN BAMBU BINGKENG",
    subtitle: "Handmade Berkualitas Tinggi Ramah Lingkungan",
    description: "Sentuhan estetik kerajinan ramah bumi hasil karya para ibu terampil.",
    image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=1200",
    buttonText: "Cari Anyaman",
    page: "catalog"
  },
  {
    title: "SALE PISANG AMBON KHAS CIBEET",
    subtitle: "Legit Manis Alami Tanpa Bahan Pengawet",
    description: "Kudapan turun temurun warisan leluhur Dayeuhluhur.",
    image: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=1200",
    buttonText: "Belanja Sale",
    page: "catalog"
  },
  {
    title: "BATIK TULIS WIJAYAKUSUMA",
    subtitle: "Menenun Warisan Kebudayaan Lokal Perbatasan",
    description: "Seni adiluhung perpaduan adat Jawa dan Sunda yang memukau.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1200",
    buttonText: "Lihat Batik",
    page: "catalog"
  },
  {
    title: "PELATIHAN LITERASI DIGITAL GRATIS",
    subtitle: "Mendampingi Pelaku UMKM Untuk Go Digital",
    description: "Edukasi kemandirian website dan digital marketing berkala.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200",
    buttonText: "Hubungi Relawan",
    page: "contact"
  }
];

export const DEFAULT_NEWS = [
  {
    id: 1,
    title: "Sinergi Relawan Mengadakan Edukasi Foto Produk Berbekal Handphone",
    category: "Pelatihan UMKM",
    date: "12 Mei 2026",
    excerpt: "Meningkatkan estetika visual kemasan merupakan langkah awal bagi para pengrajin anyaman di Desa Bingkeng untuk merambah pangsa pasar modern.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400"
  },
  {
    id: 2,
    title: "Robusta Gunung Surian Masuk Nominasi Kopi Terfavorit Cilacap",
    category: "Info Komoditas",
    date: "05 Juni 2026",
    excerpt: "Hasil panen kelompok tani di ketinggian Dayeuhluhur mencatatkan nilai ekspor lokal yang menjanjikan tahun ini berkat peningkatan literasi digital.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400"
  },
  {
    id: 3,
    title: "Pemerintah Kecamatan Dukung Penuh Digitalisasi E-Katalog Plaza",
    category: "Pemerintahan",
    date: "20 Juni 2026",
    excerpt: "Camat Dayeuhluhur mengapresiasi inovasi platform independen mandiri hasil kolaborasi pemuda Karang Taruna dan akademisi IT Cilacap Barat.",
    image: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=400"
  }
];

// Helper load database
export function initLocalDatabase() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem('dl_merchants')) {
    localStorage.setItem('dl_merchants', JSON.stringify(DEFAULT_MERCHANTS));
  }
  if (!localStorage.getItem('dl_products')) {
    localStorage.setItem('dl_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem('dl_comments')) {
    localStorage.setItem('dl_comments', JSON.stringify(DEFAULT_COMMENTS));
  }
  if (!localStorage.getItem('plaza_promos')) {
    localStorage.setItem('plaza_promos', JSON.stringify(DEFAULT_PROMOS));
  }
  if (!localStorage.getItem('plaza_news')) {
    localStorage.setItem('plaza_news', JSON.stringify(DEFAULT_NEWS));
  }
}

export function getLocalData(key) {
  if (typeof window === 'undefined') return [];
  initLocalDatabase();
  return JSON.parse(localStorage.getItem(key)) || [];
}

export function setLocalData(key, data) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}
