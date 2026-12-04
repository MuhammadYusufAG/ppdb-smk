/* src/components/sections/InformasiPPDB.jsx */
import React from "react";

const InformasiPPDB = () => {
  return (
    <section class="section py-20" aria-labelledby="ppdb-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="ppdb-label">
          Informasi PPDB 2027/2028
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="info-item">
            <strong className="text-brand-primary">Tahap Pendaftaran:</strong>
            15 Juli 2027 - 15 Agustus 2027
          </div>
          <div className="info-item">
            <strong className="text-brand-primary">Tahap Seleksi:</strong>
            20 Agustus 2027 - 10 September 2027
          </div>
          <div className="info-item">
            <strong className="text-brand-primary">Biaya Pendaftaran:</strong>
            Rp 50.000 (tidak dapat dikembalikan)
          </div>
        </div>
      </div>
    </section>
  );
};

export default InformasiPPDB;