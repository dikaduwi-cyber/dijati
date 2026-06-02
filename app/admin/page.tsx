"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Package, FolderTree, Wrench, 
  Users, LogOut, Menu, X 
} from 'lucide-react';

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
            <li className="flex items-center gap-3 bg-[#C9A063]/20 text-[#C9A063] px-4 py-3 rounded-lg cursor-pointer">
              <LayoutDashboard size={20} /> Dashboard
            </li>
            <li className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3 rounded-lg cursor-pointer transition-colors">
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
            <h2 className="font-serif text-xl md:text-2xl font-bold text-[#1F1F1F]">Dashboard</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium hidden sm:block">Halo, Admin</span>
            <div className="w-10 h-10 rounded-full bg-[#EAEAEA] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=40&q=80" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="p-4 md:p-8">
          {/* STATS WIDGETS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
            {[
              { label: 'Total Produk', value: '128', sub: '+12 produk baru' },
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
        </div>
      </div>
    </div>
  );
}