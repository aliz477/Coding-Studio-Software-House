import { 
  Cpu, 
  Smartphone, 
  Search, 
  HeartHandshake 
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Smartphone className="w-6 h-6 text-blue-600" />,
      title: "Responsif & Mobile First",
      desc: "Setiap website dioptimasi agar tampil menawan di semua ukuran layar mulai dari smartphone Android/iOS, tablet, laptop, hingga monitor desktop."
    },
    {
      icon: <Cpu className="w-6 h-6 text-blue-600" />,
      title: "Performa Super Cepat & Ringan",
      desc: "Kami menerapkan best practices penulisan kode, kompresi gambar modern, dan caching Next.js agar website Anda dapat diakses secepat kilat."
    },
    {
      icon: <Search className="w-6 h-6 text-blue-600" />,
      title: "Struktur SEO Ramah Google",
      desc: "Dilengkapi tag meta dinamis, peta situs (sitemap), skema JSON-LD, dan markup semantik yang membantu website Anda bersaing di halaman pertama Google."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-blue-600" />,
      title: "Dukungan & Garansi Maintenance",
      desc: "Tidak perlu khawatir setelah rilis. Kami memberikan garansi perbaikan bug secara gratis dan bantuan pemeliharaan sistem terdedikasi untuk kenyamanan Anda."
    }
  ];

  return (
    <section id="keunggulan" className="py-28 md:py-32 bg-slate-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
            <span>Keunggulan Coding Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Mengapa Mempercayakan <span className="text-blue-600">Proyek Digital</span> Anda Kepada Kami?
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Kami mengkombinasikan kecanggihan arsitektur kode dengan seni desain visual premium untuk menghasilkan karya digital yang memberi dampak nyata bagi bisnis Anda.
          </p>
        </div>

        {/* Features Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left group"
            >
              <div className="space-y-6">
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>
                
                {/* Details */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
