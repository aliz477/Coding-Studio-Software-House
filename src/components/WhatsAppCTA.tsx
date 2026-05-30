"use client";

import { MessageSquare, ArrowRight } from "lucide-react";

export default function WhatsAppCTA() {
  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio,%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website/sistem.%20Bisa%20dibantu?";

  return (
    <>
      {/* Inline Pre-Footer CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 sm:p-12 md:p-16 rounded-[2.5rem] text-center border border-slate-800 shadow-2xl relative overflow-hidden group">
            
            {/* Ambient Lighting Overlay */}
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl transition-opacity group-hover:opacity-100 duration-500"></div>
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl transition-opacity group-hover:opacity-100 duration-500"></div>

            <div className="space-y-6 max-w-2xl mx-auto relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Siap Mewujudkan <br />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  Ide Digital Terbaik
                </span>{" "}
                Bisnis Anda?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Jangan biarkan kompetitor melangkah lebih dulu. Mulai diskusikan kebutuhan website, landing page, atau dashboard internal kustom Anda bersama tim kami secara gratis hari ini.
              </p>
              
              <div className="pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <MessageSquare className="w-5 h-5 mr-2.5" />
                  Konsultasi Gratis via WhatsApp
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Sticky Widget */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 group"
        aria-label="Chat WhatsApp"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75 animate-ping -z-10 group-hover:hidden"></span>
        <svg
          className="w-7 h-7"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
