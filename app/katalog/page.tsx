"use client";

import React, { useState } from 'react';
import { Search } from 'lucide-react';

export interface ProductType {
  id: number;
  name: string;
  price: string;
  material: string;
  img: string;
}

const ProductCard = ({ product }: { product: ProductType }) => {
  if (!product || !product.id) return null;

  return (
    <div className="bg-white rounded-[12px] overflow-hidden border border-[#EAEAEA] group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <a className="block relative h-64 overflow-hidden shrink-0" href={`/katalog/${product.id}`}>
        <img 
          src={typeof product.img === 'string' ? product.img : ''} 
          alt={typeof product.name === 'string' ? product.name : 'Produk'} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </a>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-lg font-bold text-[#1F1F1F] mb-1">
          {typeof product.name === 'string' ? product.name : ''}
        </h3>
        <p className="text-[#6B4423] font-semibold mb-3">
          {typeof product.price === 'string' ? product.price : ''}
        </p>
        <p className="text-sm text-[#666666] mb-4 flex-grow">
          {typeof product.material === 'string' ? product.material : ''}
        </p>
        <a className="w-full py-2 text-sm text-center border border-[#6B4423] text-[#6B4423] rounded-[10px] hover:bg-[#6B4423] hover:text-white transition-all duration-300 font-medium mt-auto" href={`/katalog/${product.id}`}>
          Lihat Detail
        </a>
      </div>
    </div>
  );
};

const CATEGORIES = [
  'Semua Produk', 'Sofa', 'Meja Makan', 'Kursi', 'Lemari', 'Tempat Tidur', 'Lainnya'
];

const MATERIALS = ['Kayu Jati', 'Kayu Mahoni', 'Kayu Trembesi', 'Lainnya'];

const PRODUCTS = [
  { id: 1, name: 'Sofa Jati Minimalis', price: 'Rp 8.500.000', material: 'Kayu Jati • 3 Dudukan', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Meja Makan Jati Natural', price: 'Rp 7.900.000', material: 'Kayu Jati • 6 Kursi', img: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Kursi Jati Minimalis', price: 'Rp 1.250.000', material: 'Kayu Jati Solid', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Lemari Pakaian 3 Pintu', price: 'Rp 5.750.000', material: 'Kayu Jati • Finishing Natural', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Tempat Tidur Jati Modern', price: 'Rp 6.250.000', material: 'Kayu Jati • 180 x 200 cm', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Meja Tamu Jati Retro', price: 'Rp 2.150.000', material: 'Kayu Jati • Kaca Tempered', img: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=600&q=80' },
];

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('Semua Produk');

  return (
    <div className="container mx-auto px-6 lg:px-12 py-12 animate-fade-up">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold text-[#1F1F1F] mb-2">Katalog Produk</h1>
        <p className="text-[#666666]">Beranda / <span className="text-[#6B4423]">Katalog</span></p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-[12px] border border-[#EAEAEA] sticky top-28">
            <h3 className="font-bold text-[#1F1F1F] mb-4">Kategori</h3>
            <ul className="space-y-2 mb-8">
              {CATEGORIES.map((cat, idx) => (
                <li 
                  key={idx} 
                  onClick={() => setActiveCategory(cat)}
                  className={`p-2 rounded cursor-pointer transition-colors ${
                    activeCategory === cat 
                      ? 'text-[#6B4423] font-medium bg-[#FAF8F5]' 
                      : 'text-[#666666] hover:text-[#6B4423]'
                  }`}
                >
                  {cat}
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-[#1F1F1F] mb-4">Material</h3>
            <ul className="space-y-3">
              {MATERIALS.map((mat, i) => (
                <li key={i} className="flex items-center gap-3">
                  <input type="checkbox" id={`mat-${i}`} className="w-4 h-4 accent-[#6B4423] rounded border-gray-300" />
                  <label htmlFor={`mat-${i}`} className="text-[#666666] text-sm cursor-pointer">{mat}</label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="w-full lg:w-3/4">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div className="relative w-full sm:w-72">
              <input 
                type="text" 
                placeholder="Cari produk..." 
                className="w-full pl-10 pr-4 py-2.5 border border-[#EAEAEA] bg-white rounded-[10px] focus:outline-none focus:border-[#6B4423] transition-colors"
              />
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-sm text-[#666666] shrink-0">Urutkan:</span>
              <select className="border border-[#EAEAEA] bg-white rounded-[10px] px-3 py-2.5 text-sm focus:outline-none focus:border-[#6B4423] w-full">
                <option>Terbaru</option>
                <option>Harga Terendah</option>
                <option>Harga Tertinggi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="flex justify-center items-center gap-2 mt-12">
            <button className="w-10 h-10 rounded-lg border border-[#EAEAEA] bg-white flex items-center justify-center text-[#666666] hover:bg-[#FAF8F5] transition-colors">&lt;</button>
            <button className="w-10 h-10 rounded-lg bg-[#6B4423] text-white font-medium flex items-center justify-center shadow-md shadow-[#6B4423]/20">1</button>
            <button className="w-10 h-10 rounded-lg border border-[#EAEAEA] bg-white flex items-center justify-center text-[#666666] hover:bg-[#FAF8F5] transition-colors">2</button>
            <button className="w-10 h-10 rounded-lg border border-[#EAEAEA] bg-white flex items-center justify-center text-[#666666] hover:bg-[#FAF8F5] transition-colors">3</button>
            <button className="w-10 h-10 rounded-lg border border-[#EAEAEA] bg-white flex items-center justify-center text-[#666666] hover:bg-[#FAF8F5] transition-colors">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}