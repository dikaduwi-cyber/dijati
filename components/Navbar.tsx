"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: "Beranda", href: "/" },
    { name: "Katalog", href: "/katalog" },
    { name: "Custom Furniture", href: "/custom" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#EAEAEA] shadow-sm">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <Link href="/" className="flex flex-col group">
            <h1 className="font-serif text-2xl font-bold text-[#6B4423] tracking-wide transition-colors group-hover:text-[#9C6A3C]">
              DIJATI
            </h1>
            <span className="text-[10px] tracking-widest text-[#9C6A3C] uppercase mt-[-4px] font-sans">
              Jepara Furniture
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-all duration-300 relative py-2 hover:text-[#9C6A3C] ${
                    isActive 
                      ? "text-[#6B4423] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#6B4423]" 
                      : "text-[#1F1F1F]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/admin" 
              className="px-4 py-2 text-sm font-medium text-[#6B4423] border border-[#6B4423] rounded-[10px] hover:bg-[#6B4423] hover:text-white transition-all duration-300"
            >
              Admin Dashboard
            </Link>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-white bg-[#25D366] rounded-[10px] hover:bg-[#20b858] transition-all duration-300 flex items-center gap-2 shadow-md shadow-[#25D366]/10"
            >
              <Phone size={16} /> Hubungi Kami
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button 
            className="md:hidden text-[#1F1F1F] p-2 focus:outline-none" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-[#EAEAEA] py-6 px-6 flex flex-col gap-4 shadow-xl animate-fade-up">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`text-left py-2 font-medium border-b border-gray-50 transition-colors ${
                pathname === item.href ? "text-[#6B4423] font-bold" : "text-[#1F1F1F]"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="text-left py-2 font-medium text-[#6B4423] border-b border-gray-50"
          >
            Admin Dashboard
          </Link>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-2 py-3 text-center font-medium text-white bg-[#25D366] rounded-[10px] flex items-center justify-center gap-2"
          >
            <Phone size={18} /> Hubungi Kami
          </a>
        </div>
      )}
    </nav>
  );
}