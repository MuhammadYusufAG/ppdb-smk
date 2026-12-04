/* src/components/sections/Persyaratan.jsx */
import React from "react";

const Persyaratan = () => {
  return (
    <section class="section py-20" aria-labelledby="persyaratan-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="persyaratan-label">
          Persyaratan Pendaftaran
        </h2>
        <ul className="persyaratan-list space-y-3 max-w-2xl mx-auto">
          <li>Kartu Identitas Pelajar (KIP) atau KTP/SMM</li>
          <li>Fotot 3x4 latar biru (2 lembar)</li>
          <li>Fotokopy nilai raport semester terlalu</li>
          <li>
            Surat keterangan dari kepala sekolah asal (untuk pemindahan)
          </li>
          <li>Kartu keluarga (KK) fotokopi</li>
          <li>Izin orang tua/penjaga (diberi saat pendaftaran)</li>
        </ul>
      </div>
    </section>
  );
};

export default Persyaratan;