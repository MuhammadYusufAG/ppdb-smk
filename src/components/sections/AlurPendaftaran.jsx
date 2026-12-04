/* src/components/sections/AlurPendaftaran.jsx */
import React from "react";

const AlurPendaftaran = () => {
  return (
    <section class="section py-20" aria-labelledby="alur-label">
      <div className="container mx-auto">
        <h2 className="font-display display-3 mb-8 text-center" id="alur-label">
          Alur Pendaftaran
        </h2>
        <div className="alur-step grid grid-cols-1 gap-4 max-w-2xl mx-auto">
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              1
            </span>
            <div className="alur-step-content">
              <h3>Mengisi Formulir Online</h3>
              <p>
                Isi data diri dan pilihan program keahlian melalui website resmi.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              2
            </span>
            <div className="alur-step-content">
              <h3>Upload Berkas</h3>
              <p>
                Upload KTP, nilai raport, dan foto sesuai spesifikasi yang telah
                ditentukan.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              3
            </span>
            <div className="alur-step-content">
              <h3>Verifikasi Data</h3>
              <p>
                Tim admin memeriksa kelengkapan dan validitas berkas yang telah
                diupload.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              4
            </span>
            <div className="alur-step-content">
              <h3>Bayar Biaya</h3>
              <p>
                Lakukan pembayaran biaya pendaftaran melalui metode yang tersedia.
              </p>
            </div>
          </div>
        </div>
        <div className="alur-step grid grid-cols-1 gap-4 my-8">
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              5
            </span>
            <div className="alur-step-content">
              <h3>Menerima Konfirmasi</h3>
              <p>
                Dapatkan email/SMS konfirmasi penerimaan pendaftaran dengan nomor
                registrasi.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              6
            </span>
            <div className="alur-step-content">
              <h3>Tayang Seleksi</h3>
              <p>
                Tayang ujian seleksi atau evaluasi portfolio sesuai program
                keahlian.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              7
            </span>
            <div className="alur-step-content">
              <h3>Diterima atau Diproses</h3>
              <p>
                Dapatkan hasil pengaduan, lulus atau info lanjut proses.
              </p>
            </div>
          </div>
          <div className="alur-step">
            <span className="alur-step-number font-display font-bold text-brand-primary">
              8
            </span>
            <div className="alur-step-content">
              <h3>Daftar Ulang</h3>
              <p>
                Lakukan pendaftaran ulang dan terima KK/SK Pendaftaran.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlurPendaftaran;