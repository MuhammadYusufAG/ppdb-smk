/* src/components/sections/Hero.jsx */
import React from "react";

const Hero = () => {
  return (
    <section class="hero min-h-screen flex items-center justify-center px-4">
      <div className="hero-content text-center max-w-2xl">
        <h1 className="hero-headline font-display display-1 mb-4">
          Bentuk Masa Depan Karirmu di <span className="text-brand-secondary">SMK Bina Nusantara</span>
        </h1>
        <p className="hero-subheadline text-text-secondary mb-8">
          Program keahlian terpercaya, pendaftaran PPDB 2027/2028 sekarang terbuka
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary display-3">Mulai Pendaftaran</button>
          <button className="btn-secondary margin-left-2">Lihat Program Keahlian</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;