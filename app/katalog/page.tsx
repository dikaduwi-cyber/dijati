"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default function KatalogPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      // Mengambil data produk dari Supabase
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: false }); // Menampilkan yang terbaru di atas

      if (error) {
        console.error("Gagal mengambil data:", error);
      } else if (data) {
        setProducts(data);
      }
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6 lg:px-12 animate-fade-up">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F] mb-4">
            Katalog Produk
          </h1>
          <p className="text-[#666666]">
            Temukan koleksi furniture jati terbaik untuk kebutuhan Anda.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <p className="text-[#C9A063] font-medium animate-pulse">Memuat produk...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-[#EAEAEA]">
            <p className="text-gray-500">Belum ada produk. Silakan tambah dari Admin Dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden border border-[#EAEAEA] group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  {/* Mengambil gambar pertama (index 0) dari array image_urls untuk cover */}
                  {product.image_urls && product.image_urls.length > 0 ? (
                    <img 
                      src={product.image_urls[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                  )}
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg font-bold text-[#1F1F1F] mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-[#C9A063] font-bold mb-4 mt-auto">
                    Rp {Number(product.price).toLocaleString('id-ID')}
                  </p>
                  
                  {/* Tombol yang akan mengarahkan ke halaman detail (slider gambar) */}
                  <Link 
                    href={`/katalog/${product.id}`}
                    className="block w-full py-2.5 text-sm text-center border border-[#1F1F1F] text-[#1F1F1F] rounded-lg hover:bg-[#1F1F1F] hover:text-white transition-colors font-medium"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}