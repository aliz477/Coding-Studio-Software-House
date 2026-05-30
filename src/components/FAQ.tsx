"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Berapa biaya pembuatan website atau sistem kustom?",
      a: "Biaya pembuatan sangat bervariasi bergantung pada tingkat kompleksitas fitur, jumlah halaman, dan spesifikasi desain. Kami berkomitmen untuk selalu memberikan penawaran terbaik dan fleksibel yang disesuaikan dengan anggaran serta skala bisnis Anda. Konsultasikan langsung secara gratis untuk mendapatkan penawaran resmi!"
    },
    {
      q: "Berapa lama estimasi waktu pengerjaan proyek?",
      a: "Landing page sederhana umumnya selesai dalam 3-7 hari kerja. Website profil perusahaan atau portal sekolah memerlukan waktu sekitar 1-3 minggu. Sedangkan sistem internal dashboard kustom yang lebih kompleks membutuhkan waktu 3-6 minggu atau lebih, tergantung pada spesifikasi detail alur sistem."
    },
    {
      q: "Apakah harga yang dibayar sudah termasuk domain dan hosting?",
      a: "Ya, setiap paket pembuatan website atau landing page di Coding Studio sudah termasuk pendaftaran nama domain gratis (misal: .com, .id, .my.id) dan hosting performa tinggi bergaransi selama 1 tahun pertama."
    },
    {
      q: "Apakah website buatan Coding Studio mudah diedit sendiri?",
      a: "Tentu saja! Kami membangun website profil dengan dashboard admin (CMS) yang sangat ramah pengguna, sehingga Anda dapat mengubah konten teks, menambahkan gambar produk, atau mengunggah berita baru secara mandiri tanpa memerlukan keahlian pemrograman."
    },
    {
      q: "Bagaimana jika terjadi kendala atau bug setelah website diluncurkan?",
      a: "Semua produk buatan Coding Studio dilindungi oleh garansi perbaikan bug dan pemeliharaan gratis pasca-rilis. Kami siap membantu memantau performa website Anda dan melakukan perbaikan segera apabila terdapat kendala teknis."
    }
  ];

  const handleToggle = (idx: number) => {
    if (activeIndex === idx) {
      setActiveIndex(null);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <section id="faq" className="py-28 md:py-32 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
            <span>FAQ - Pertanyaan Umum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Menjawab Segala <span className="text-blue-600">Keraguan</span> Anda
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Kami merangkum beberapa pertanyaan mendasar yang paling sering ditanyakan oleh calon klien kami sebelum mempercayakan proyek digital mereka.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-slate-50/50 rounded-2xl border transition-all duration-300 ${
                  isOpen ? "border-blue-500/30 bg-white shadow-md shadow-slate-100" : "border-slate-200/50"
                }`}
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left p-6 flex items-center justify-between space-x-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-blue-600 border-blue-100" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                
                {/* Content with modern grid row collapse transition */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 border-t border-slate-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="p-6 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white/50 rounded-b-2xl">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
