/* src/App.jsx */
import React from "react";
import { Navbar } from "@/components";
import Hero from "@/components/sections/Hero";
import Profil from "@/components/sections/Profil";
import Keunggulan from "@/components/sections/Keunggulan";
import ProgramKeahlian from "@/components/sections/ProgramKeahlian";
import InformasiPPDB from "@/components/sections/InformasiPPDB";
import JalurPendaftaran from "@/components/sections/JalurPendaftaran";
import Persyaratan from "@/components/sections/Persyaratan";
import AlurPendaftaran from "@/components/sections/AlurPendaftaran";
import Faq from "@/components/sections/Faq";
import Kontak from "@/components/sections/Kontak";
import Footer from "@/components/Footer";
import FormDaftar from "@/components/sections/FormDaftar";

function App() {
  return (
    <div className="min-h-screen bg-background-page text-text-primary font-body">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Profil Section */}
      <Profil />

      {/* Keunggulan Section */}
      <Keunggulan />

      {/* Program Keahlian Section */}
      <ProgramKeahlian />

      {/* Informasi PPDB Section */}
      <InformasiPPDB />

      {/* Jalur Pendaftaran Section */}
      <JalurPendaftaran />

      {/* Persyaratan Section */}
      <Persyaratan />

      {/* Alur Pendaftaran Section */}
      <AlurPendaftaran />

      {/* FAQ Section */}
      <Faq />

      {/* Kontak Section */}
      <Kontak />

      {/* Footer */}
      <Footer />

      {/* Formulir Pendaftar */}
      <FormDaftar />
    </div>
  );
}

export default App;