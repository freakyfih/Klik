import type { CSSProperties } from "react";
import { Outlet } from "react-router-dom";

export default function Navbar() {
  return (
    <>
    <article>

    <nav
      aria-label="breadcrumb"
        style={{ "--pico-nav-breadcrumb-divider": ' ', justifyContent:"center"} as CSSProperties}
      >
        <ul>
        <li><a href="/settings">Pengaturan</a></li>
        <li><a href="/campaigns">Iklan</a></li>
        <li><a href="/">Halaman Utama</a></li>
        <li><a href="/notifications">Notifikasi</a></li>
        </ul>
      </nav>

    </article>
      <Outlet />
    </>
      );
}
