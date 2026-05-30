"use client";

import { useState } from "react";
import { ExternalLink, Tag } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "Semua Proyek" },
    { id: "web", name: "Website" },
    { id: "landing", name: "Landing Page" },
    { id: "dashboard", name: "Dashboard & System" },
  ];

  const projects = [
    {
      title: "EduAcademy Portal",
      category: "web",
      desc: "Website portal sekolah & pendaftaran siswa baru terintegrasi sistem pembayaran online dan database admin.",
      tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
      mockupBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
      mockupText: "E-LEARNING PORTAL",
    },
    {
      title: "SaaS Launch Page",
      category: "landing",
      desc: "Landing page peluncuran produk SaaS automasi pemasaran dengan formulir leads berkonversi tinggi.",
      tags: ["React", "Tailwind CSS", "Framer Motion"],
      mockupBg: "bg-gradient-to-br from-emerald-400 to-teal-600",
      mockupText: "CONVERSION LAUNCH",
    },
    {
      title: "Medika POS & Inventory",
      category: "dashboard",
      desc: "Sistem manajemen stok, kasir, dan antrean klinik kesehatan dengan fitur grafik analitik bulanan.",
      tags: ["Next.js", "TypeScript", "MySQL"],
      mockupBg: "bg-gradient-to-br from-rose-500 to-red-600",
      mockupText: "MEDIKA DASHBOARD",
    },
    {
      title: "Catering Kita Company Profile",
      category: "web",
      desc: "Website company profile interaktif untuk bisnis katering skala besar lengkap dengan katalog menu modern.",
      tags: ["Next.js", "Tailwind CSS", "NodeJS"],
      mockupBg: "bg-gradient-to-br from-amber-400 to-orange-500",
      mockupText: "CATERING PROFIL",
    },
    {
      title: "Layanan Desa Digital",
      category: "web",
      desc: "Aplikasi portal layanan surat-menyurat warga desa dan integrasi dashboard laporan kelembagaan.",
      tags: ["React", "Bootstrap", "Laravel"],
      mockupBg: "bg-gradient-to-br from-violet-500 to-purple-600",
      mockupText: "DESA DIGITAL",
    },
    {
      title: "AgroFarm Admin Panel",
      category: "dashboard",
      desc: "Dashboard monitoring sensor kelembapan tanah, suhu kebun hidroponik, dan rekap hasil panen.",
      tags: ["React", "Chart.js", "Firebase"],
      mockupBg: "bg-gradient-to-br from-cyan-400 to-blue-600",
      mockupText: "AGROFARM DASHBOARD",
    },
  ];

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="portofolio" className="py-28 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
            <span>Portofolio Hasil Karya</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Karya Terbaik Yang <span className="text-blue-600">Membantu Bisnis</span> Tumbuh
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Kami bangga telah berkolaborasi dengan berbagai UMKM, sekolah, instansi, dan startup untuk menciptakan solusi digital terbaik yang fungsional dan estetis.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid of Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="bg-slate-50/50 rounded-3xl overflow-hidden border border-slate-200/50 hover:border-blue-500/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              {/* Custom Mockup Illustration Background */}
              <div className={`h-48 ${project.mockupBg} relative flex items-center justify-center p-6 group-hover:scale-[1.01] transition-all duration-300`}>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-900 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-[10px] font-mono font-black text-white/40 tracking-[0.2em] border-2 border-white/20 px-4 py-2.5 rounded-xl uppercase">
                  {project.mockupText}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                    <Tag className="w-3 h-3 mr-1.5" />
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500 font-mono text-[10px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
