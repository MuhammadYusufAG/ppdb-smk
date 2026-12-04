/* src/components/sections/Footer.jsx */
import React from "react";

const Footer = () => {
  return (
    <footer class="footer bg-brand-primary py-12">
      <div className="container mx-auto">
        <div className="footer-brand mb-8">
          <a href="#hero" className="font-display text-xl font-semibold text-white">
            SMK Bina Nusantara
          </a>
          <p className="text-white/60 text-sm mt-2">Premium. Modern. Elegan.</p>
        </div>
        <div className="footer-links grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <a href="#hero" className="text-white/60 hover:text-white transition-colors">
            Beranda
          </a>
          <a href="#profil" className="text-white/60 hover:text-white transition-colors">
            Profil
          </a>
          <a href="#keunggulan" className="text-white/60 hover:text-white transition-colors">
            Keunggulan
          </a>
          <a href="#program" className="text-white/60 hover:text-white transition-colors">
            Program
          </a>
          <a href="#ppdb" className="text-white/60 hover:text-white transition-colors">
            PPDB
          </a>
          <a href="#kontak" className="text-white/60 hover:text-white transition-colors">
            Kontak
          </a>
        </div>
        <div className="footer-bottom">
          <span className="text-white/40 text-sm">
            &copy; 2027 SMK Bina Nusantara. All rights reserved.
          </span>
          <span className="text-white/40 text-sm separator mx-2">|</span>
          <span className="text-white/30 text-sm">Hak Cipta Dilindungi</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;