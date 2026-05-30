import { CheckCircle2, Award, Users, Laptop } from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: <Laptop className="w-5 h-5 text-blue-600" />,
      value: "150+",
      label: "Proyek Selesai",
    },
    {
      icon: <Users className="w-5 h-5 text-blue-600" />,
      value: "98%",
      label: "Klien Puas",
    },
    {
      icon: <Award className="w-5 h-5 text-blue-600" />,
      value: "5+",
      label: "Tahun Pengalaman",
    },
  ];

  const highlights = [
    "Desain Modern & Kustom (Bukan Template Murahan)",
    "Kode Bersih (Clean Code) & Mudah Dikembangkan",
    "Optimasi Kecepatan Maksimal & SEO Ramah Google",
    "Layanan Bantuan & Pemeliharaan Terdedikasi",
  ];

  return (
    <section id="tentang" className="py-28 md:py-32 bg-slate-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
              <span>Tentang Coding Studio</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Mitra Teknologi Terpercaya Untuk <br className="hidden sm:inline" />
              <span className="text-blue-600">Transformasi Digital</span> Bisnis Anda
            </h2>
            
            <p className="text-base text-slate-600 leading-relaxed">
              Coding Studio adalah software house profesional yang berdedikasi tinggi untuk membantu UMKM, instansi pemerintah, sekolah, dan startup kecil naik kelas melalui solusi teknologi kustom berkualitas tinggi.
            </p>
            
            <p className="text-base text-slate-600 leading-relaxed">
              Kami percaya bahwa setiap bisnis berhak mendapatkan sistem digital yang handal, cepat, dan indah. Itulah mengapa kami fokus memikirkan setiap detail arsitektur kode dan keindahan visual antarmuka pengguna Anda.
            </p>

            {/* Highlights list */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-700 leading-snug">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Stats & Visual Presentation */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 w-full">
            {/* Grid of stats cards */}
            <div className="grid sm:grid-cols-3 gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    {stat.icon}
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-900">{stat.value}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Quality Statement Box */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-500/10 space-y-4">
              <h4 className="text-lg font-bold">Komitmen Kami Kepada Anda</h4>
              <p className="text-sm text-blue-50 leading-relaxed">
                &ldquo;Kami tidak hanya sekadar menulis baris kode. Kami mendengarkan kebutuhan bisnis Anda, mendesain alur kerja yang efisien, dan melahirkan produk digital yang memicu pertumbuhan pendapatan serta efisiensi operasional Anda secara nyata.&rdquo;
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-bold text-sm">
                  CS
                </div>
                <div>
                  <p className="text-xs font-bold leading-none">Coding Studio Team</p>
                  <span className="text-[10px] text-blue-200">Creative & Engineering Lead</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
