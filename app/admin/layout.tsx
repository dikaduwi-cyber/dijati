import React from 'react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Layout khusus untuk admin.
  // Kita HANYA merender 'children' (yaitu halaman admin)
  // TANPA mengimpor komponen Navbar dan Footer.
  return <>{children}</>;
}