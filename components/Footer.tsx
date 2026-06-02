import React from "react";
import Link from "next/link";
// HAPUS Instagram dan Facebook dari import ini:
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1F1F1F] text-white pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Kolom 1: Brand & Sosial Media */}
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#C9A063] tracking-wide mb-4">
              DIJATI
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Furniture Jati Berkualitas dari Jepara. Wujudkan hunian impian Anda dengan sentuhan kayu jati premium dan pengerjaan ahli.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A063] transition-colors text-sm font-bold">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A063] transition-colors text-sm font-bold">
                FB
              </a>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div>
            <h4 className="font-bold text-lg mb-6">Tautan Cepat</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link href="/katalog" className="hover:text-white transition-colors">Katalog Produk</Link></li>
              <li><Link href="/custom" className="hover:text-white transition-colors">Custom Furniture</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Tentang Kami</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Kategori */}
          <div>
            <h4 className="font-bold text-lg mb-6">Kategori</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="/katalog" className="hover:text-white transition-colors">Sofa & Kursi Tamu</Link></li>
              <li><Link href="/katalog" className="hover:text-white transition-colors">Set Meja Makan</Link></li>
              <li><Link href="/katalog" className="hover:text-white transition-colors">Tempat Tidur</Link></li>
              <li><Link href="/katalog" className="hover:text-white transition-colors">Lemari Pakaian</Link></li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div>
            <h4 className="font-bold text-lg mb-6">Kontak Kami</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#C9A063] shrink-0" size={18} />
                <span>Jl. Raya Jepara - Kudus KM. 12, Tahunan, Jepara, Jawa Tengah</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#C9A063] shrink-0" size={18} />
                <span>+62 821-3744-7852</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#C9A063] shrink-0" size={18} />
                <span>info@dijatifurniture.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Dijati Furniture Jepara. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}