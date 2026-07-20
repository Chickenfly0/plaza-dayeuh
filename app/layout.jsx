import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import LuhurAI from './components/LuhurAI';

export const metadata = {
  title: 'PLAZA DAYEUHLUHUR - Ekosistem Digital UMKM Kecamatan Dayeuhluhur',
  description: 'Wadah sinergi digital mandiri Karang Taruna dan relawan untuk mempromosikan produk kuliner, pertanian, kerajinan anyaman bambu Bingkeng, dan batik tulis khas Kecamatan Dayeuhluhur, Kabupaten Cilacap.',
  keywords: 'Dayeuhluhur, UMKM, Cilacap, Kopi Surian, Anyaman Bingkeng, Batik Wijayakusuma, Ekosistem Digital',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        {/* FontAwesome for Icons */}
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
          precedence="default"
        />
        {/* Google Fonts (Poppins) */}
        <link 
          rel="preconnect" 
          href="https://fonts.googleapis.com" 
        />
        <link 
          rel="preconnect" 
          href="https://fonts.gstatic.com" 
          crossOrigin="anonymous" 
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
          precedence="default"
        />
      </head>
      <body className="bg-slate-50 text-slate-800 flex flex-col min-h-screen">
        <Header />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight max-w-3xl">Dukung Keberlanjutan PLAZA DAYEUHLUHUR</h1>
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <LuhurAI />
      </body>
    </html>
  );
}
