import React from 'react';
import Link from 'next/link';
import { 
  Phone, CheckCircle, Wrench, LayoutDashboard, Truck, 
  ShieldCheck, ChevronRight, Star 
} from 'lucide-react';

// --- MOCK DATA ---
const CATEGORIES = [
  { id: 1, name: 'Sofa', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'Meja Makan', img: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'Kursi', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80' },
  { id: 4, name: 'Lemari', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=400&q=80' },
  { id: 5, name: 'Tempat Tidur', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80' },
  { id: 6, name: 'Lainnya', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80' },
];

const PRODUCTS = [
  { id: 1, name: 'Sofa Jati Minimalis', price: 'Rp 8.500.000', material: 'Kayu Jati • 3 Dudukan', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Meja Makan Jati Natural', price: 'Rp 7.900.000', material: 'Kayu Jati • 6 Kursi', img: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Kursi Jati Minimalis', price: 'Rp 1.250.000', material: 'Kayu Jati Solid', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Lemari Pakaian 3 Pintu', price: 'Rp 5.750.000', material: 'Kayu Jati • Finishing Natural', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80' },
];

const TESTIMONIALS = [
  { id: 1, name: 'Budi Santoso', location: 'Pemilik Villa - Bali', text: 'Kualitas furniture sangat bagus, finishing rapi dan sesuai ekspektasi. Pengiriman juga aman.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
  { id: 2, name: 'Rina Marlina', location: 'Ibu Rumah Tangga - Jakarta', text: 'Pesan meja makan custom, hasilnya sangat memuaskan. Terima kasih Jepara Furniture!', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
  { id: 3, name: 'Andi Wijaya', location: 'Owner Hotel - Bandung', text: 'Repeat order untuk project hotel kami. Pelayanan cepat dan profesional. Kualitas tidak diragukan.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
];

export default function Home() {
  return (
    <div className="animate-fade-up">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Living Room" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Furniture Jepara Berkualitas untuk Rumah, Villa, Hotel, dan Kantor
            </h1>
            <p className="text-lg text-gray-200 mb-10 font-light">
              Kayu jati pilihan, dikerjakan oleh pengrajin berpengalaman dengan detail dan kualitas terbaik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/katalog" 
                className="px-6 py-3 bg-[#6B4423] text-white rounded-[10px] font-medium text-center hover:bg-[#9C6A3C] transition-all shadow-lg shadow-[#6B4423]/20"
              >
                Lihat Katalog
              </Link>
              <a 
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white rounded-[10px] font-medium flex items-center justify-center gap-2 hover:bg-[#20b858] transition-all shadow-lg shadow-[#25D366]/20"
              >
                <Phone size={20} /> Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="py-12 bg-white border-b border-[#EAEAEA]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <CheckCircle className="text-[#C9A063]" size={24}/>, title: "Kayu Jati Pilihan", sub: "Material berkualitas terbaik" },
              { icon: <Wrench className="text-[#C9A063]" size={24}/>, title: "Pengrajin Ahli", sub: "Berpengalaman puluhan tahun" },
              { icon: <LayoutDashboard className="text-[#C9A063]" size={24}/>, title: "Bisa Custom", sub: "Ukuran & desain fleksibel" },
              { icon: <Truck className="text-[#C9A063]" size={24}/>, title: "Pengiriman Aman", sub: "Ke seluruh Indonesia" },
              { icon: <ShieldCheck className="text-[#C9A063]" size={24}/>, title: "Garansi Produk", sub: "Jaminan kualitas setiap item" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#FAF8F5] transition-colors">
                <div className="p-3 bg-[#FAF8F5] rounded-full shrink-0">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-[#1F1F1F] text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-[#666666]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-[#9C6A3C] uppercase tracking-widest text-sm font-semibold mb-2">Kategori Produk</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F]">Temukan Furniture Sesuai Kebutuhan Anda</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CATEGORIES.map(cat => (
              <Link 
                href="/katalog"
                key={cat.id} 
                className="bg-white rounded-xl p-4 text-center cursor-pointer border border-[#EAEAEA] hover:border-[#9C6A3C] hover:shadow-lg transition-all group block"
              >
                <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-[#FAF8F5]">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h4 className="font-medium text-[#1F1F1F]">{cat.name}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-[#9C6A3C] uppercase tracking-widest text-sm font-semibold mb-2">Produk Unggulan</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F]">Pilihan Terbaik Dari Kami</h2>
            </div>
            <Link 
              href="/katalog" 
              className="hidden sm:flex items-center gap-2 px-4 py-2 border border-[#6B4423] text-[#6B4423] rounded-[10px] hover:bg-[#6B4423] hover:text-white transition-colors text-sm font-medium"
            >
              Lihat Semua <ChevronRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map(product => (
              <div key={product.id} className="bg-white rounded-[12px] overflow-hidden border border-[#EAEAEA] group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-64 overflow-hidden">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-[#1F1F1F] mb-1">{product.name}</h3>
                  <p className="text-[#6B4423] font-semibold mb-3">{product.price}</p>
                  <p className="text-sm text-[#666666] mb-4">{product.material}</p>
                  <Link 
                    href={`/katalog/${product.id}`}
                    className="block w-full py-2 text-sm text-center border border-[#6B4423] text-[#6B4423] rounded-[10px] hover:bg-[#6B4423] hover:text-white transition-colors font-medium"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <Link 
            href="/katalog" 
            className="flex sm:hidden mt-8 w-full items-center justify-center gap-2 px-4 py-3 border border-[#6B4423] text-[#6B4423] rounded-[10px] hover:bg-[#6B4423] hover:text-white transition-colors text-sm font-medium"
          >
            Lihat Semua Produk
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-[#9C6A3C] uppercase tracking-widest text-sm font-semibold mb-2">Testimoni Pelanggan</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F]">Kepercayaan Pelanggan Adalah Prioritas Kami</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(testi => (
              <div key={testi.id} className="bg-white p-8 rounded-[12px] shadow-sm border border-[#EAEAEA]">
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} size={18} className="fill-[#C9A063] text-[#C9A063]" />)}
                </div>
                <p className="text-[#666666] mb-8 leading-relaxed">"{testi.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testi.img} alt={testi.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-[#1F1F1F] text-sm">{testi.name}</h4>
                    <p className="text-xs text-[#9C6A3C]">{testi.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}