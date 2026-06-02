"use client";

import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

const PRODUCTS = [
  { id: 1, name: 'Sofa Jati Minimalis', price: 'Rp 8.500.000', material: 'Kayu Jati • 3 Dudukan', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Meja Makan Jati Natural', price: 'Rp 7.900.000', material: 'Kayu Jati • 6 Kursi', img: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Kursi Jati Minimalis', price: 'Rp 1.250.000', material: 'Kayu Jati Solid', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Lemari Pakaian 3 Pintu', price: 'Rp 5.750.000', material: 'Kayu Jati • Finishing Natural', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80' },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = parseInt(params.id as string) || 1;
  const currentProduct = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  const [mainImage, setMainImage] = useState(currentProduct.img);

  useEffect(() => {
    setMainImage(currentProduct.img);
  }, [currentProduct]);

  return (
    <div className="container mx-auto px-6 lg:px-12 py-12 animate-fade-up">
      <div className="mb-8">
        <p className="text-[#666666] text-sm">
          <Link href="/" className="hover:text-[#6B4423]">Beranda</Link> /{' '}
          <Link href="/katalog" className="hover:text-[#6B4423]">Katalog</Link> /{' '}
          <span className="text-[#6B4423] font-medium">{currentProduct.name}</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 mb-20">
        <div className="w-full lg:w-1/2">
          <div className="bg-[#FAF8F5] rounded-[12px] overflow-hidden mb-4 border border-[#EAEAEA] h-[400px] md:h-[500px]">
            <img src={mainImage} alt={currentProduct.name} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F] mb-4">{currentProduct.name}</h1>
          <p className="font-serif text-2xl text-[#6B4423] font-bold mb-8">{currentProduct.price}</p>
          
          <div className="mb-8">
            <h4 className="font-bold text-[#1F1F1F] mb-2">Deskripsi Produk</h4>
            <p className="text-[#666666] leading-relaxed text-sm">
              {currentProduct.name} dengan desain modern dan elegan. Terbuat dari kayu jati pilihan berkualitas tinggi.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/6281234567890" className="flex-1 py-4 bg-[#25D366] text-white rounded-[10px] font-medium flex items-center justify-center gap-2 hover:bg-[#20b858]">
              <Phone size={20} /> Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}