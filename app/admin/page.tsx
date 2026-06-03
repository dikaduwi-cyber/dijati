"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { 
  LayoutDashboard, Package, FolderTree, Wrench, 
  Users, LogOut, Menu, X 
} from 'lucide-react';

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard'); // State untuk memindah halaman menu
  
  // State untuk form upload
  const [nama, setNama] = useState('');
  const [harga, setHarga] = useState('');
  const [material, setMaterial] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [description, setDescription] = useState('');
  const [slug, setSlug] = useState('');
  const [files, setFiles] = useState<FileList | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // State untuk angka dinamis di Dashboard
// State untuk angka dinamis di Dashboard
const [totalProduk, setTotalProduk] = useState('0');
const [products, setProducts] = useState<any[]>([]);
const [editingId, setEditingId] = useState<number | null>(null);

// Menarik jumlah produk dari Supabase untuk ditampilkan di widget
useEffect(() => {
  const fetchData = async () => {

    // Total produk
    const { count } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });

    if (count !== null) {
      setTotalProduk(count.toString());
    }

    // Daftar produk
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: false });

    if (data) {
      setProducts(data);
    }
  };

  fetchData();
}, [isUploading]);

// =================================
// HANDLE EDIT PRODUK
// =================================
const handleEdit = (product: any) => {
  setEditingId(product.id);

  setNama(product.name || '');
  setHarga(product.price || '');
  setMaterial(product.material || '');
  setDimensions(product.dimensions || '');
  setDescription(product.description || '');
  setSlug(product.slug || '');
};

// =================================
// HANDLE HAPUS PRODUK
// =================================
const handleDelete = async (id: number) => {
  const confirmDelete = confirm(
    "Yakin ingin menghapus produk ini?"
  );

  if (!confirmDelete) return;

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) {
    alert("Gagal menghapus produk");
    return;
  }

  setProducts(products.filter((p) => p.id !== id));

  alert("Produk berhasil dihapus");
};

// =================================
// Generate Slug
// =================================
const generateSlug = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '');
};

// =================================
// Fungsi Upload Produk
// =================================
const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!files || files.length === 0) return alert("Pilih minimal 1 gambar!");
    
    setIsUploading(true);

    try {
      const uploadedUrls: string[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${i}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('produk')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('produk')
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrlData.publicUrl);
      }

            let dbError;

            if (editingId) {

              const { error } = await supabase
                .from('products')
                .update({
                  name: nama,
                  price: harga,
                  material: material,
                  dimensions: dimensions,
                  description: description,
                  slug: generateSlug(nama),
                })
                .eq('id', editingId);

              dbError = error;

            } else {

              const { error } = await supabase
                .from('products')
                .insert([
                  {
                    name: nama,
                    price: harga,
                    material: material,
                    dimensions: dimensions,
                    description: description,
                    slug: generateSlug(nama),
                    image_urls: uploadedUrls
                  }
                ]);

              dbError = error;
            }

      if (dbError) throw dbError;
      
      alert("Berhasil! Produk dan gambar sudah tersimpan.");
      setNama('');
      setHarga('');
      setMaterial('');
      setDimensions('');
      setDescription('');
      setSlug('');
      setFiles(null);
      setEditingId(null);
      
    } catch (error: any) {
      console.error("Error:", error);
      alert("Terjadi kesalahan: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#FAF8F5] overflow-hidden animate-fade-up">
      {/* MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1F1F1F] text-white flex flex-col transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <Link href="/" className="font-serif text-2xl font-bold text-[#C9A063]">
            DIJATI<span className="text-white block text-sm font-sans tracking-widest font-normal">FURNITURE</span>
          </Link>
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4 mt-4">Menu Utama</p>
          <ul className="space-y-2">
            <li 
              onClick={() => setActiveMenu('dashboard')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${activeMenu === 'dashboard' ? 'bg-[#C9A063]/20 text-[#C9A063]' : 'text-gray-400 hover:text-white'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </li>
            <li 
              onClick={() => setActiveMenu('produk')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${activeMenu === 'produk' ? 'bg-[#C9A063]/20 text-[#C9A063]' : 'text-gray-400 hover:text-white'}`}
            >
              <Package size={20} /> Produk
            </li>
            <li className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3 rounded-lg cursor-pointer transition-colors">
              <FolderTree size={20} /> Kategori
            </li>
            <li className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3 rounded-lg cursor-pointer transition-colors">
              <Wrench size={20} /> Permintaan Custom
            </li>
          </ul>
          
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4 mt-8">Pengaturan</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3 rounded-lg cursor-pointer transition-colors">
              <Users size={20} /> Profil
            </li>
            <li className="flex items-center gap-3 text-red-400 hover:text-red-300 px-4 py-3 rounded-lg cursor-pointer transition-colors mt-auto">
              <Link href="/" className="flex items-center gap-3 w-full">
                <LogOut size={20} /> Kembali ke Beranda
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* HEADER */}
        <header className="bg-white p-4 md:p-6 border-b border-[#EAEAEA] flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-[#1F1F1F] p-1" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h2 className="font-serif text-xl md:text-2xl font-bold text-[#1F1F1F]">
              {activeMenu === 'dashboard' ? 'Dashboard' : 'Kelola Produk'}
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium hidden sm:block">Halo, Admin</span>
            <div className="w-10 h-10 rounded-full bg-[#EAEAEA] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=40&q=80" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* CONTENT AREA BERDASARKAN MENU YANG DIPILIH */}
        <div className="p-4 md:p-8">
          
          {/* TAMPILAN 1: DASHBOARD ASLI (Muncul jika menu Dashboard diklik) */}
          {activeMenu === 'dashboard' && (
            <>
              {/* STATS WIDGETS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                {[
                  { label: 'Total Produk', value: totalProduk, sub: 'Data dari Database' },
                  { label: 'Total Kategori', value: '8', sub: '+2 kategori baru' },
                  { label: 'Permintaan Custom', value: '24', sub: '3 baru hari ini' },
                  { label: 'Pengunjung Bulan Ini', value: '1,256', sub: '+15% dari bulan lalu' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-[#EAEAEA] shadow-sm">
                    <p className="text-[#666666] text-sm mb-2">{stat.label}</p>
                    <h3 className="font-bold text-3xl text-[#1F1F1F] mb-2">{stat.value}</h3>
                    <p className="text-xs text-[#25D366] font-medium">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* RECENT REQUESTS TABLE */}
              <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#EAEAEA] flex justify-between items-center">
                  <h3 className="font-bold text-lg text-[#1F1F1F]">Permintaan Custom Terbaru</h3>
                  <button className="text-sm text-[#6B4423] font-medium hover:underline">Lihat Semua</button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead className="bg-[#FAF8F5]">
                      <tr>
                        <th className="p-4 text-xs font-semibold text-[#666666] uppercase tracking-wider">Nama</th>
                        <th className="p-4 text-xs font-semibold text-[#666666] uppercase tracking-wider">WhatsApp</th>
                        <th className="p-4 text-xs font-semibold text-[#666666] uppercase tracking-wider">Keterangan</th>
                        <th className="p-4 text-xs font-semibold text-[#666666] uppercase tracking-wider">Status</th>
                        <th className="p-4 text-xs font-semibold text-[#666666] uppercase tracking-wider">Tanggal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {[
                        { name: 'Budi Santoso', wa: '0812-3456-7890', ket: 'Meja makan 8 kursi jati', status: 'Baru', date: '02 Jun 2026', color: 'bg-blue-100 text-blue-700 border border-blue-200' },
                        { name: 'Rina Marlina', wa: '0812-2345-6780', ket: 'Lemari pakaian 4 pintu', status: 'Diproses', date: '01 Jun 2026', color: 'bg-yellow-100 text-yellow-700 border border-yellow-200' },
                        { name: 'Andi Wijaya', wa: '0821-3456-7890', ket: 'Meja kerja minimalis', status: 'Selesai', date: '28 Mei 2026', color: 'bg-green-100 text-green-700 border border-green-200' },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-[#FAF8F5] transition-colors">
                          <td className="p-4 font-medium text-[#1F1F1F]">{row.name}</td>
                          <td className="p-4 text-[#666666]">{row.wa}</td>
                          <td className="p-4 text-[#666666]">{row.ket}</td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${row.color}`}>
                              {row.status}
                            </span>
                          </td>
                          <td className="p-4 text-[#666666] text-sm">{row.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAMPILAN 2: FORM UPLOAD (Muncul jika menu Produk diklik) */}
          {activeMenu === 'produk' && (
            <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm p-6 max-w-2xl">
              <h3 className="font-bold text-xl text-[#1F1F1F] mb-6">Tambah Produk Baru</h3>
              <form onSubmit={handleUpload}>
                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">Nama Produk</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Kursi Jati Minimalis" 
                    value={nama} 
                    onChange={(e) => {
                      setNama(e.target.value);

                      setSlug(
                        e.target.value
                          .toLowerCase()
                          .trim()
                          .replace(/\s+/g, '-')
                          .replace(/[^\w\-]+/g, '')
                      );
                    }}
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]" 
                    required 
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">Harga (Angka saja)</label>
                  <input 
                    type="number" 
                    placeholder="Contoh: 1500000" 
                    value={harga} 
                    onChange={(e) => setHarga(e.target.value)} 
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]" 
                    required 
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">
                    Material
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kayu Jati Grade A"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">
                    Dimensi
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 180 x 90 x 75 cm"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">
                    Slug URL
                  </label>
                  <input
                    type="text"
                    placeholder="meja-makan-jati-natural"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">
                    Deskripsi Produk
                  </label>
                  <textarea
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tulis deskripsi lengkap produk..."
                    className="w-full p-3 border border-[#EAEAEA] focus:border-[#C9A063] focus:outline-none rounded-lg text-[#1F1F1F]"
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-[#666666] text-sm font-semibold mb-2">Pilih Gambar (Bisa lebih dari satu)</label>
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*"
                    onChange={(e) => setFiles(e.target.files)} 
                    className="w-full p-3 border border-[#EAEAEA] border-dashed rounded-lg bg-[#FAF8F5] text-[#666666]" 
                    required 
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isUploading}
                  className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-colors ${isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1F1F1F] hover:bg-black'}`}
                >
                  {
                    isUploading
                      ? "Memproses..."
                      : editingId
                        ? "Update Produk"
                        : "Simpan Produk ke Database"
                  }
                </button>
              </form>
              <hr className="my-8" />

<h3 className="font-bold text-xl mb-4">
  Daftar Produk
</h3>

<div className="space-y-4">

  {products.map((product) => (
    <div
      key={product.id}
      className="border border-[#EAEAEA] rounded-lg p-4 flex justify-between items-center"
    >
      <div>
        <h4 className="font-bold">
          {product.name}
        </h4>

        <p className="text-sm text-gray-500">
          Rp {Number(product.price).toLocaleString('id-ID')}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => handleEdit(product)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(product.id)}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Hapus
        </button>
      </div>
    </div>
  ))}

</div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}