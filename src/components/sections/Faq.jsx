/* src/components/sections/Faq.jsx */
import React from "react";

const Faq = () => {
  return (
    <section class="section py-20" aria-labelledby="faq-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="faq-label">FAQ</h2>
        <div className="faq-container max-w-2xl mx-auto">
          <div className="faq-item border-b border-border pb-4 last:border-0">
            <button
              className="faq-question w-full text-left py-3 px-0 font-medium text-text-primary hover:bg-background-page transition-colors"
            >
              Bisa ganti jalur pendaftaran setelah submit?
            </button>
            <div className="faq-answer py-3 px-0 text-text-secondary line-clamp-3">
              Ya, Anda dapat mengubah jalur pendaftaran sebelum tanggal tutup
              pendaftaran (15 Agustus 2027). Log in ke akun Anda dan pilih opsi
              "Ubah Jalur".
            </div>
          </div>
          <div className="faq-item border-b border-border pb-4 last:border-0">
            <button
              className="faq-question w-full text-left py-3 px-0 font-medium text-text-primary hover:bg-background-page transition-colors"
            >
              Berapa biaya pendaftaran?
            </button>
            <div className="faq-answer py-3 px-0 text-text-secondary line-clamp-3">
              Biaya pendaftaran adalah Rp 50.000, yang bukan dapat dikembalikan
              setelah proses verifikasi dimulai.
            </div>
          </div>
          <div className="faq-item border-b border-border pb-4 last:border-0">
            <button
              className="faq-question w-full text-left py-3 px-0 font-medium text-text-primary hover:bg-background-page transition-colors"
            >
              Apakah ada ujian seleksi?
            </button>
            <div className="faq-answer py-3 px-0 text-text-secondary line-clamp-3">
              Tergantung program keahlian. Beberapa program memerlukan ujian berbasis
              kompetensi, sementara program lain menerima nilai raport sebagai syarat.
            </div>
          </div>
          <div className="faq-item border-b border-border pb-4 last:border-0">
            <button
              className="faq-question w-full text-left py-3 px-0 font-medium text-text-primary hover:bg-background-page transition-colors"
            >
              Apakah PPDB Bina Nusantara terakreditasi?
            </button>
            <div className="faq-answer py-3 px-0 text-text-secondary line-clamp-3">
              Ya, SMK Bina Nusantara terakreditasi B oleh Badan Akreditasi Nasional
              Pendidikan (BAN-PT).
            </div>
          </div>
          <div className="faq-item last:border-0">
            <button
              className="faq-question w-full text-left py-3 px-0 font-medium text-text-primary hover:bg-background-page transition-colors"
            >
              Apakah ada fasilitas bentuk untuk siswa berkebutuhan khusus?
            </button>
            <div className="faq-answer py-3 px-0 text-text-secondary line-clamp-3">
              Ya, sekolah telah menyediakan fasilitas aksesibilitas dasar dan akan
              terus ditingkatkan sesuai kebutuhan siswa.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;