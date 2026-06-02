"use client";

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, CheckCircle, ShieldCheck, Wrench, UploadCloud } from 'lucide-react';

export default function CustomFurniturePage() {
  return (
    <div className="container mx-auto px-6 lg:px-12 py-12 animate-fade-up">
      <div className="mb-12">
        <h1 className="font-serif text-4xl font-bold text-[#1F1F1F] mb-2">Pesan Furniture Custom</h1>
        <p className="text-[#666666]">
          <Link href="/" className="hover:text-[#6B4423]">Beranda</Link> /{' '}
          <span className="text-[#6B4423] font-medium">Custom Furniture</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* LEFT - INFO */}
        <div className="w-full lg:w-1/2">
          <h2 className="font-serif text-3xl font-bold text-[#1F1F1F] mb-6">
            Wujudkan Furniture Impian Sesuai Kebutuhan Anda
          </h2>
          <p className="text-[#666666] mb-10 leading-relaxed text-lg">
            Kirimkan referensi desain, ukuran, dan kebutuhan khusus Anda. Tim pengrajin ahli kami akan menghubungi Anda untuk tahap konsultasi lebih lanjut.
          </p>

          <div className="space-y-8">
            {[
              { icon: <LayoutDashboard className="text-[#C9A063]" size={28}/>, title: "Desain Bebas", sub: "Bisa custom sesuai keinginan dari referensi internet, majalah, atau desain arsitek." },
              { icon: <CheckCircle className="text-[#C9A063]" size={28}/>, title: "Ukuran Fleksibel", sub: "Sesuaikan dimensi dan proporsi agar sangat pas dengan ukuran ruang di rumah Anda." },
              { icon: <ShieldCheck className="text-[#C9A063]" size={28}/>, title: "Material Berkualitas", sub: "Bebas pilih jenis kayu jati/mahoni, pilihan warna finishing, hingga bahan pelapis busa." },
              { icon: <Wrench className="text-[#C9A063]" size={28}/>, title: "Pengerjaan Profesional", sub: "Dikerjakan langsung oleh pengrajin ahli Jepara dengan standar kontrol kualitas ketat." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-5">
                <div className="p-4 bg-white rounded-xl h-fit border border-[#EAEAEA] shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-[#1F1F1F] text-lg mb-1">{item.title}</h4>
                  <p className="text-[#666666] text-sm leading-relaxed">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div className="w-full lg:w-1/2">
          <div className="bg-white p-8 md:p-10 rounded-[16px] border border-[#EAEAEA] shadow-xl shadow-black/5">
            <h3 className="font-serif text-2xl font-bold text-[#1F1F1F] mb-8">Form Permintaan Custom</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[#1F1F1F] mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama lengkap" 
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-[10px] focus:outline-none focus:border-[#6B4423] focus:ring-1 focus:ring-[#6B4423] transition-all" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#1F1F1F] mb-2">Nomor WhatsApp</label>
                <input 
                  type="text" 
                  placeholder="Contoh: 081234567890" 
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-[10px] focus:outline-none focus:border-[#6B4423] focus:ring-1 focus:ring-[#6B4423] transition-all" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#1F1F1F] mb-2">Email (Opsional)</label>
                <input 
                  type="email" 
                  placeholder="email@domain.com" 
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-[10px] focus:outline-none focus:border-[#6B4423] focus:ring-1 focus:ring-[#6B4423] transition-all" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#1F1F1F] mb-2">Upload Referensi Gambar</label>
                <div className="border-2 border-dashed border-[#EAEAEA] rounded-[12px] p-8 text-center bg-[#FAF8F5] cursor-pointer hover:border-[#9C6A3C] hover:bg-[#FDFCFB] transition-all">
                  <UploadCloud className="mx-auto text-[#9C6A3C] mb-3" size={36} />
                  <p className="text-sm font-medium text-[#1F1F1F]">Klik atau drag file gambar ke area ini</p>
                  <p className="text-xs text-[#666666] mt-2">Format yang didukung: JPG, PNG (Maks. 5MB)</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1F1F1F] mb-2">Deskripsi Kebutuhan</label>
                <textarea 
                  rows={5} 
                  placeholder="Ceritakan detail ukuran, jenis kayu, dan warna yang Anda inginkan..." 
                  className="w-full px-4 py-3 border border-[#EAEAEA] rounded-[10px] focus:outline-none focus:border-[#6B4423] focus:ring-1 focus:ring-[#6B4423] transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-[#6B4423] text-white rounded-[10px] font-bold text-lg hover:bg-[#9C6A3C] transition-all shadow-lg shadow-[#6B4423]/20"
              >
                Kirim Permintaan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}