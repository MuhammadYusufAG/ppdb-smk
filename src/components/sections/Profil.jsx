/* src/components/sections/Profil.jsx */
import React from "react";

const Profil = () => {
  return (
    <section class="section py-20" aria-labelledby="profil-label">
      <div className="container mx-auto text-center">
        <h2 className="font-display display-3 mb-8" id="profil-label">
          Profil Sekolah
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="profil-card bg-white p-6 rounded-lg shadow">
            <h3>Visi</h3>
            <p>
              Membentuk generasi kultur profesional melalui pendidikan kekehuan
              yang unggul.
            </p>
          </div>
          <div className="profil-card bg-white p-6 rounded-lg shadow">
            <h3>Misi</h3>
            <p>
              Menyediakan pendidikan keakuan berkualitas yang terintegrasi dengan
              standar industri.
            </p>
          </div>
          <div className="profil-card bg-white p-6 rounded-lg shadow">
            <h3>Sejarah</h3>
            <p>
              Berdiri sejak 20 tahun yang lalu, telah membentuk puluhan ribuan
              alumni kompetensi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profil;