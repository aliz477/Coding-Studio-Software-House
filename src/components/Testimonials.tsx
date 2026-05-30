import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Pemilik Toko Mebel Budi",
      quote: "Pembuatan landing page penjualan dari Coding Studio sangat membantu penjualan produk kami. Sejak dirilis, leads pembeli dari WhatsApp naik hampir 40%. Desainnya sangat rapi dan pengerjaannya sangat cepat!",
      rating: 5,
      avatarInitial: "B",
    },
    {
      name: "Amalia Putri",
      role: "Kepala Sekolah SMA IT Harapan",
      quote: "Website portal sekolah kami sekarang terlihat jauh lebih modern dan profesional dibandingkan sekolah lain. Orang tua murid baru memuji antarmuka pendaftaran online yang bersih dan mudah digunakan di HP.",
      rating: 5,
      avatarInitial: "A",
    },
    {
      name: "Rian Hidayat",
      role: "Co-Founder AgriTech Startup",
      quote: "Kami membuat dashboard monitoring IoT dan sistem internal kami bersama Coding Studio. Penulisan kode sangat rapi, responsive, dan terdokumentasi dengan baik. Komunikasi tim mereka sangat luar biasa!",
      rating: 5,
      avatarInitial: "R",
    },
  ];

  return (
    <section id="testimoni" className="py-28 md:py-32 bg-slate-50/50 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700">
            <span>Ulasan & Testimoni Klien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Apa Kata Mereka Yang <span className="text-blue-600">Telah Sukses</span> Bersama Kami?
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Dengarkan langsung ulasan jujur dari para pemilik usaha, pendidik, dan founder startup yang telah mengoptimalkan proses bisnis mereka dengan produk digital kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Quote Icon Overlay */}
              <div className="absolute top-6 right-8 text-blue-100 group-hover:text-blue-200 transition-colors duration-300">
                <Quote className="w-10 h-10 rotate-180" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(testi.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* Quote Content */}
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{testi.quote}&rdquo;
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-slate-100 mt-6">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                  {testi.avatarInitial}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{testi.name}</h4>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">
                    {testi.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
