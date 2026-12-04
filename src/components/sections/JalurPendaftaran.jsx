/* src/components/sections/JalurPendaftaran.jsx */
import React from "react";

const JalurPendaftaran = () => {
  return (
    <section class="section py-20" aria-labelledby="jalur-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="jalur-label">
          Jalur Pendaftaran
        </h2>
        <div className="grid grid-cols-1 gap-6 max-w-6xl mx-auto">
          <div className="jalur-item border-l-4 border-brand-primary p-6 hover:bg-background-page transition-colors">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <span>Pendaftaran Online</span>
            <p>
              Isi form via website, upload berkas digital, bayar melalui gateway.
            </p>
          </div>
          <div className="jalur-item border-l-4 border-brand-primary p-6 hover:bg-background-page transition-colors">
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
            <span>Pendaftaran Offline</span>
            <p>
              Datang langsung ke sekretariat sekolah, isi formulir kertas, bayar cash.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JalurPendaftaran;