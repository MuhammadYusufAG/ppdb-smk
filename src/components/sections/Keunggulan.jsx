/* src/components/sections/Keunggulan.jsx */
import React from "react";

const Keunggulan = () => {
  return (
    <section class="section py-20" aria-labelledby="keunggulan-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="keunggulan-label">
          Keunggulan Sekolah
        </h2>
        <div className="keunggulan-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="keunggulan-card p-8 bg-transparent relative">
            <div className="keunggulan-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <circle cx="8.5" cy="19.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <h3 className="mb-2">Laboratorium Komputer Terlengkap</h3>
            <p className="text-text-secondary">
              100+ unit komputer terbaru dengan software industri
            </p>
            <div
              className="absolute left-0 top-0 bottom-0 w-4 h-full bg-brand-primary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:transform-scale-y-100"
            />
          </div>
          <div className="keunggulan-card p-8 bg-transparent relative">
            <div className="keunggulan-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <polygon
                  points="12 2 15 22 3 22 8.5 14 2 8.5 12 2"
                />
                <rect x="2" y="6" width="20" height="6" rx="1" ry="1" />
                <circle cx="12" cy="18" r="1.5" />
              </svg>
            </div>
            <h3 className="mb-2">Pengalaman Industri</h3>
            <p className="text-text-secondary">
              Program kerjasama dengan 50+ perusahaan terkait
            </p>
            <div
              className="absolute left-0 top-0 bottom-0 w-4 h-full bg-brand-primary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:transform-scale-y-100"
            />
          </div>
          <div className="keunggulan-card p-8 bg-transparent relative">
            <div className="keunggulan-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h3 className="mb-2">Sertifikasi Keahlian</h3>
            <p className="text-text-secondary">
              Lulusan mendapatkan sertifikasi nasional sesuai kompetensi keahlian
            </p>
            <div
              className="absolute left-0 top-0 bottom-0 w-4 h-full bg-brand-primary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:transform-scale-y-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Keunggulan;