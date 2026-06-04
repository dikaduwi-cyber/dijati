"use client";

import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);

  const [product, setProduct] = useState<any>(null);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single();

      if (error) {
        console.error(error);
      } else {
        setProduct(data);

        if (data?.image_urls?.length > 0) {
          setMainImage(data.image_urls[0]);
        }
      }

      setLoading(false);
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Memuat produk...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Produk tidak ditemukan.</p>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Halo Dijati Furniture,

Saya tertarik dengan produk:

${product.name}

Mohon informasi lebih lanjut.`
  );

  return (
    <div className="container mx-auto px-6 lg:px-12 py-12">
      {/* Breadcrumb */}
      <div className="mb-8">
        <p className="text-[#666666] text-sm">
          <Link href="/" className="hover:text-[#6B4423]">
            Beranda
          </Link>{" "}
          /{" "}
          <Link href="/katalog" className="hover:text-[#6B4423]">
            Katalog
          </Link>{" "}
          /{" "}
          <span className="text-[#6B4423] font-medium">
            {product.name}
          </span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">

        {/* Gallery */}
        <div className="w-full lg:w-1/2">

          <div className="bg-[#FAF8F5] rounded-xl overflow-hidden border border-[#EAEAEA] aspect-[4/3] flex items-center justify-center p-2">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Thumbnail */}
          {product.image_urls?.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {product.image_urls.map((img: string, index: number) => (
                <img
                  key={index}
                  src={img}
                  alt={`thumb-${index}`}
                  onClick={() => setMainImage(img)}
                  className={`w-24 h-24 object-contain bg-white rounded-lg border cursor-pointer ${
                    mainImage === img
                      ? "border-[#C9A063] border-2"
                      : "border-gray-200"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="w-full lg:w-1/2">

          <h1 className="font-serif text-4xl font-bold text-[#1F1F1F] mb-4">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-[#C9A063] mb-8">
            Rp {Number(product.price).toLocaleString("id-ID")}
          </p>

          {product.material && (
            <div className="mb-4">
              <h3 className="font-semibold text-[#1F1F1F] mb-1">
                Material
              </h3>
              <p className="text-[#666666]">
                {product.material}
              </p>
            </div>
          )}

          {product.dimensions && (
            <div className="mb-4">
              <h3 className="font-semibold text-[#1F1F1F] mb-1">
                Dimensi
              </h3>
              <p className="text-[#666666]">
                {product.dimensions}
              </p>
            </div>
          )}

          {product.description && (
            <div className="mb-8">
              <h3 className="font-semibold text-[#1F1F1F] mb-2">
                Deskripsi Produk
              </h3>
              <p className="text-[#666666] leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          <a
            href={`https://wa.me/6282137447852?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-4 bg-[#25D366] text-white rounded-lg font-medium hover:bg-[#20b858] transition"
          >
            <Phone size={20} />
            Chat WhatsApp
          </a>

        </div>
      </div>
    </div>
  );
}