/* src/components/sections/FormDaftar.jsx */
import React, { useState } from "react";
import { useMutation } from "@/components/hooks/useMutation";
import { useFetch } from "@/components/hooks/useFetch";

const FormDaftar = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    namaLengkap: "",
    email: "",
    noTelepon: "",
    alamat: "",
    programKeahlian: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Fetch PPDB info from BE
  const { data: ppdbInfo, loading: ppdbLoading } = useFetch("/api/ppdb/info");

  // Handle form submission
  const { mutate, loading: submitLoading, success, error } = useMutation(
    "/api/pendaftaran"
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await submitFormData(formData);
      if (success) {
        // Show success state
        setFormData({
          namaLengkap: "",
          email: "",
          noTelepon: "",
          alamat: "",
          programKeahlian: "",
        });
      }
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  const submitFormData = async (data) => {
    const result = await mutate(data);
    setSuccess(result.success);
    return result;
  };

  if (ppdbLoading) {
    return <p>Memuat info PPDB...</p>;
  }

  return (
    <section class="section py-10" aria-labelledby="form-label">
      <div className="container mx-auto max-w-lg">
        <h2 className="font-display display-3 mb-8 text-center" id="form-label">
          Daftar PPDB 2027/2028
        </h2>

        {/* Info PPDB */}
        {ppdbInfo && (
          <div className="mb-6 p-4 bg-background-card rounded-lg">
            <h3 className="font-display text-sm mb-3">Informasi PPDB</h3>
            <p>
              <strong>Tahap Pendaftaran:</strong> {ppdbInfo[0].mulai} - {ppdbInfo[0].tutup}
            </p>
            <p>
              <strong>Biaya Pendaftaran:</strong> {ppdbInfo[2].nominal}
            </p>
          </div>
        )}

        {/* Formulir Pendaftaran */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              No Telepon
            </label>
            <input
              type="tel"
              name="noTelepon"
              value={formData.noTelepon}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Alamat
            </label>
            <textarea
              name="alamat"
              rows={3}
              value={formData.alamat}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-brand-primary"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Program Keahlian
            </label>
            <select
              name="programKeahlian"
              value={formData.programKeahlian}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="" disabled>
                -- Pilih Program --
              </option>
              <option value="Rekayasa Perangkat Lunak">Rekayasa Perangkat Lunak</option>
              <option value="Teknik Elektronika">Teknik Elektronika</option>
              <option value="Otomotif">Otomotif</option>
              <option value="Akuntansi">Akuntansi</option>
              <option value="Pemasaran">Pemasaran</option>
              <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
              <option value="Perhotelan">Perhotelan</option>
              <option value="Keperawatan">Keperawatan</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitLoading}
            className="btn btn-primary w-full py-4"
          >
            {submitLoading ? "Mengirim..." : "Daftar Sekarang"}
          </button>

          {/* Success/Error State */}
          {success && (
            <div className="mt-4 p-4 bg-green-100 rounded-lg">
              <p className="text-green-800">✅ Pendaftaran berhasil disimpan!</p>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-100 rounded-lg">
              <p className="text-red-800">❌ {error}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default FormDaftar;