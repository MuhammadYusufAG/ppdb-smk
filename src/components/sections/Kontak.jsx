/* src/components/sections/Kontak.jsx */
import React from "react";

const Kontak = () => {
  return (
    <section class="section py-20" aria-labelledby="kontak-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="kontak-label">
          Kontak &amp; Lokasi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="contact-item border-b border-border pb-6 last:border-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M2 12l20 0" />
            </svg>
            <span>
              Alamat: Jl. Bina Nusantara No. 123, Kec. Palmerah, Kota Jakarta
              Utara 14450
            </span>
          </div>
          <div className="contact-item border-b border-border pb-6 last:border-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.33 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.33-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0-6 6z"
              />
              <line x1="2" y1="7" x2="22" y2="7" />
            </svg>
            <span>Telepon: (021) 4567-8901</span>
          </div>
          <div className="contact-item border-b border-border pb-6 last:border-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <path d="M4 12h8v8H4z" />
              <circle cx="9" cy="17" r="1" />
              <path d="M17 12H5v.01" />
            </svg>
            <span>Email: ppdb@binanusantara.smk</span>
          </div>
          <div className="contact-item last:border-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              Jam operasional: Senin - Jumat, 07:00 - 16:00
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Kontak;