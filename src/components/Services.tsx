import { 
  Globe, 
  Zap, 
  BarChart3, 
  Settings2, 
  CheckCircle2 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Globe className="w-6 h-6 text-blue-600" />,
      glowColor: "group-hover:border-blue-500/30 group-hover:shadow-blue-500/5",
      title: "Website Kustom & Profil Perusahaan",
      desc: "Pembuatan website profil perusahaan, portal instansi, atau web sekolah dengan tampilan modern, responsif, dan mudah dikelola.",
      bullets: [
        "Desain kustom unik & profesional",
        "Integrasi CMS yang ramah pengguna",
        "Keamanan tinggi & optimasi SEO",
        "Tampilan Mobile Sempurna"
      ]
    },
    {
      icon: <Zap className="w-6 h-6 text-emerald-600" />,
      glowColor: "group-hover:border-emerald-500/30 group-hover:shadow-emerald-500/5",
      title: "Landing Page Konversi Tinggi",
      desc: "Didesain khusus untuk meningkatkan penjualan produk, promosi event, atau pendaftaran prospek (leads) kampanye pemasaran Anda.",
      bullets: [
        "Headline persuasif & visual tajam",
        "Tombol aksi (CTA) sangat jelas",
        "Waktu muat halaman super cepat",
        "Terintegrasi analitik & WhatsApp"
      ]
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-violet-600" />,
      glowColor: "group-hover:border-violet-500/30 group-hover:shadow-violet-500/5",
      title: "Dashboard Admin & Analitik",
      desc: "Visualisasikan data bisnis Anda dalam bentuk grafik interaktif, tabel dinamis, ekspor laporan, dan kelola aktivitas operasional real-time.",
      bullets: [
        "Grafik & chart interaktif modern",
        "Manajemen pengguna & hak akses (RBAC)",
        "Ekspor Excel/PDF instan",
        "Desain antarmuka bersih & nyaman"
      ]
    },
    {
      icon: <Settings2 className="w-6 h-6 text-rose-600" />,
      glowColor: "group-hover:border-rose-500/30 group-hover:shadow-rose-500/5",
      title: "Sistem Internal & Aplikasi Kustom",
      desc: "Automasi proses bisnis Anda dengan sistem kasir, manajemen stok, sistem keanggotaan, portal sekolah, atau CRM kustom sesuai alur kerja Anda.",
      bullets: [
        "Automasi alur kerja operasional",
        "Database aman & terstruktur",
        "Integrasi API pihak ketiga",
        "Pelatihan pemakaian gratis"
      ]
    }
  ];

  return (
    <section id="layanan" className="py-28 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
            <span>Layanan Utama Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Solusi Digital Lengkap Untuk <span className="text-blue-600">Akselerasi Bisnis</span> Anda
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Kami menghadirkan berbagai layanan pengembangan perangkat lunak berkualitas tinggi dengan teknologi modern untuk membantu mendigitalisasi operasional usaha Anda secara efektif.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`bg-slate-50/50 hover:bg-white p-8 rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group ${service.glowColor}`}
            >
              <div className="space-y-6">
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                {/* Title & Desc */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                {/* Bullets List */}
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {service.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-blue-500 shrink-0 mt-0.5 transition-colors" />
                      <span className="text-xs font-semibold text-slate-700">{bullet}</span>
                    </div>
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
