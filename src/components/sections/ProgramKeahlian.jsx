/* src/components/sections/ProgramKeahlian.jsx */
import React from "react";

const ProgramKeahlian = () => {
  return (
    <section class="section py-20" aria-labelledby="program-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-6 text-center" id="program-label">
          Program Keahlian
        </h2>
        <p className="body-2 center-text mb-8 text-text-secondary">
          Pilih program yang sesuai minat dan bakat Anda
        </p>
        <div className="program-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>Rekayasa Perangkat Lunak</h3>
            <p>Pengembangan perangkat lunak dan aplikasi</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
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
            <h3>Teknik Elektronika</h3>
            <p>Sistem elektronika dan pembuatan perangkat</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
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
            <h3>Otomotif</h3>
            <p>Teknik servis dan perawatan kendaraan</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <rect x="2" y="6" width="20" height="12" rx="1" ry="1" />
                <polyline points="2 12 8 4 16 4 22 12 14 16 6 12 2" />
              </svg>
            </div>
            <h3>Akuntansi</h3>
            <p>Pencatatan keuangan dan laporan keuangan</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path d="M2 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4a2 2 0 0 0-2 2V4c0-1.1.9-2 2-2z" />
                <path d="M4 12h8v8H4z" />
                <circle cx="9" cy="17" r="1" />
                <path d="M17 12H5v.01" />
              </svg>
            </div>
            <h3>Pemasaran</h3>
            <p>Strategi pemasaran dan digital marketing</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path d="M2 12l20 0" />
              </svg>
            </div>
            <h3>Desain Komunikasi Visual</h3>
            <p>Desain grafis dan visual komunikasi</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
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
            <h3>Perhotelan</h3>
            <p>Manajemen hotel dan layanan pengunjung</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
          <div className="program-card p-8 bg-transparent relative">
            <div className="program-icon bg-background-page rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>Keperawatan</h3>
            <p>Perawatan kesehatan dasar dan first aid</p>
            <div
              className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-brand-primary to-brand-secondary transform transform-gpu rotate-0 origin-top-left transition-transform duration-300 hover:opacity-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramKeahlian;