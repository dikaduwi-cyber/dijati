import React from 'react';

export interface ProductType {
  id: number;
  name: string;
  price: string;
  material?: string;
  description?: string;
  dimensions?: string;
  slug?: string;
  img: string;
}

interface ProductCardProps {
  product?: ProductType;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Mencegah error jika prop product undefined atau tidak memiliki id
  if (!product || !product.id) {
    return null;
  }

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
}