"use client";

import { ArrowRight, MessageSquare, Terminal, Shield, Sparkles, Code2, Globe2 } from "lucide-react";

export default function Hero() {
  const handleScrollToServices = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const servicesSection = document.querySelector("#layanan");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappUrl = "https://wa.me/6281234567890?text=Halo%20Coding%20Studio,%20saya%20tertarik%20untuk%20konsultasi%20pembuatan%20website/sistem.%20Bisa%20dibantu?";

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Premium Background Lights and Grids */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-1/4 w-[450px] h-[450px] bg-gradient-to-tr from-blue-400/10 to-indigo-400/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-gradient-to-br from-indigo-300/10 to-purple-300/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: "3s" }}></div>
        <div 
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1.5px, transparent 1.5px)`,
            backgroundSize: "32px 32px"
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
            {/* Tagline */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50/80 backdrop-blur-sm border border-blue-100 rounded-full text-xs font-semibold text-blue-700 shadow-sm shadow-blue-100/20">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span className="tracking-wide uppercase text-[10px]">Premium Software House</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] md:leading-[1.1]">
              Ubah Ide Anda Menjadi <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Aplikasi Kustom Premium
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Coding Studio membangun website responsif, landing page berkonversi tinggi, dashboard admin interaktif, dan sistem internal kustom dengan standar desain premium yang disesuaikan khusus untuk perkembangan bisnis Anda.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-600/15 hover:shadow-xl hover:shadow-blue-600/20 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <MessageSquare className="w-5 h-5 mr-2.5" />
                Konsultasi Gratis via WhatsApp
              </a>
              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-slate-700 bg-slate-50/50 hover:bg-slate-100/80 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-300 group"
              >
                Lihat Layanan Kami
                <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust badges */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">100%</p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">Garansi Uptime</p>
              </div>
              <div className="text-center lg:text-left space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Premium</p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">Kualitas Desain</p>
              </div>
              <div className="text-center lg:text-left space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">SEO</p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">Penuh Optimasi</p>
              </div>
            </div>
          </div>

          {/* Right Mockup Column */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <div className="w-full max-w-xl bg-slate-950 rounded-3xl p-3 sm:p-4 shadow-2xl shadow-slate-900/10 border border-slate-800/80 relative group transition-transform duration-500 hover:scale-[1.01]">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-slate-900 px-2">
                <div className="flex space-x-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/80"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono tracking-widest uppercase flex items-center space-x-1.5">
                  <Code2 className="w-3 h-3 text-blue-500" />
                  <span>coding-studio-ide</span>
                </div>
                <div className="w-4 h-4"></div>
              </div>

              {/* Window Body Mockup */}
              <div className="pt-4 px-2 space-y-4">
                
                {/* Visual Workspace Bar */}
                <div className="flex items-center justify-between bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800/40">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center text-blue-400 border border-blue-500/10">
                      <Terminal className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-bold text-white leading-tight">AdminPanel.tsx</h4>
                      <span className="text-[9px] text-slate-500 font-mono flex items-center">
                        <Globe2 className="w-2.5 h-2.5 mr-1" />
                        Next.js Router Component
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
                    Active Dev
                  </span>
                </div>

                {/* Dashboard Grid Mockup */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-2.5 hover:border-slate-800 transition-colors">
                    <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Conversion rate</p>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-xl font-bold text-white tracking-tight">4.82%</span>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1 rounded">+1.2%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div className="w-[75%] h-full bg-blue-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-2.5 hover:border-slate-800 transition-colors">
                    <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Security level</p>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-xl font-bold text-white tracking-tight">Max SSL</span>
                      <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-1 rounded">Grade A+</span>
                    </div>
                    <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div className="w-[95%] h-full bg-indigo-500 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Real-time Graph Mockup */}
                <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-3.5 hover:border-slate-800 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Analytics Stream</span>
                    <span className="text-[9px] text-slate-500 font-mono">Live Operations</span>
                  </div>
                  <div className="flex items-end justify-between h-20 px-2 pt-2 border-b border-slate-900/50">
                    <div className="w-4 h-[35%] bg-slate-900 rounded-md"></div>
                    <div className="w-4 h-[55%] bg-slate-900 rounded-md"></div>
                    <div className="w-4 h-[45%] bg-slate-900 rounded-md"></div>
                    <div className="w-4 h-[65%] bg-blue-600/40 rounded-md"></div>
                    <div className="w-4 h-[80%] bg-blue-500 rounded-md shadow-lg shadow-blue-500/15"></div>
                    <div className="w-4 h-[95%] bg-indigo-500 rounded-md shadow-lg shadow-indigo-500/15"></div>
                  </div>
                </div>

                {/* Secure Badge Mockup Footer */}
                <div className="flex items-center justify-between text-slate-500 text-[10px] font-mono px-2 pt-1 border-t border-slate-900/60">
                  <span className="flex items-center">
                    <Shield className="w-3.5 h-3.5 text-blue-500 mr-2" />
                    AES-256 SSL Encryption Active
                  </span>
                  <span>React v19.0</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
