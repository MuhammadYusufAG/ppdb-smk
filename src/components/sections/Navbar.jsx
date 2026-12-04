/* src/components/sections/Navbar.jsx */
import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar bg-white py-2 fixed top-0 left-0 right-0 z-50 box-shadow">
      <div className="container mx-auto flex items-center justify-between">
        <a href="#hero" className="font-display text-2xl font-semibold text-brand-primary">
          SMK Bina Nusantara
        </a>
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <a href="#hero" className="text-text-secondary hover:text-brand-primary transition-colors">
              Beranda
            </a>
          </li>
          <li>
            <a href="#profil" className="text-text-secondary hover:text-brand-primary transition-colors">
              Profil
            </a>
          </li>
          <li>
            <a href="#keunggulan" className="text-text-secondary hover:text-brand-primary transition-colors">
              Keunggulan
            </a>
          </li>
          <li>
            <a href="#program" className="text-text-secondary hover:text-brand-primary transition-colors">
              Program
            </a>
          </li>
          <li>
            <a href="#ppdb" className="text-text-secondary hover:text-brand-primary transition-colors">
              PPDB
            </a>
          </li>
          <li>
            <a href="#kontak" className="text-text-secondary hover:text-brand-primary transition-colors">
              Kontak
            </a>
          </li>
        </ul>
        <div className="nav-cta">
          <button className="btn btn-primary">Daftar Sekarang</button>
        </div>
        <button
          className="menu-toggle md:hidden flex flex-col items-center gap-2 cursor-pointer"
          aria-label="Buka menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;