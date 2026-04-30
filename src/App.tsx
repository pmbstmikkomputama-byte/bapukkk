/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Wrench, 
  Coffee, 
  Ghost, 
  Construction, 
  Instagram, 
  Zap,
  Hammer,
  Bug,
  MousePointer2
} from "lucide-react";

export default function App() {
  const funnyReasons = [
    "Kabel servernya lagi dipinjam tikus buat main ayunan.",
    "Programmer kami lagi nyari hidayah di dalem kulkas.",
    "Database-nya lagi 'healing' gara-gara kebanyakan input mantan.",
    "Servernya lagi ngambek, minta ganti oli pake boba.",
    "Lagi nunggu paket kesabaran dari kurir yang salah alamat."
  ];

  const randomReason = funnyReasons[Math.floor(Math.random() * funnyReasons.length)];

  return (
    <div className="min-h-screen bg-orange-400 flex items-center justify-center p-4 md:p-8 font-sans selection:bg-yellow-300 selection:text-black overflow-x-hidden">
      
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -left-20 w-64 md:w-96 h-64 md:h-96 bg-blue-500 rounded-full opacity-30 -z-10"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 right-10 w-48 md:w-64 h-48 md:h-64 bg-pink-400 rounded-full opacity-30 -z-10"
        />
        <div className="absolute top-20 right-20 flex flex-col gap-2 opacity-20">
          <div className="h-2 w-20 bg-black rounded-full"></div>
          <div className="h-2 w-12 bg-black rounded-full ml-8"></div>
        </div>
      </div>

      <main className="relative bg-white w-full max-w-4xl border-[6px] md:border-[10px] border-black p-6 md:p-12 rounded-[30px] md:rounded-[60px] shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] md:shadow-[30px_30px_0px_0px_rgba(0,0,0,1)] z-10 transition-all">
        
        {/* Decor: Floating Bubbles */}
        <motion.div 
          initial={{ rotate: -45, scale: 0 }}
          animate={{ rotate: -12, scale: 1 }}
          className="absolute -top-8 -left-8 md:-top-12 md:-left-12 w-24 h-24 md:w-32 md:h-32 bg-yellow-300 rounded-full border-[6px] md:border-8 border-black flex items-center justify-center text-3xl md:text-4xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          ⚠️
        </motion.div>
        
        <motion.div 
          initial={{ rotate: 45, scale: 0 }}
          animate={{ rotate: 6, scale: 1 }}
          className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-28 h-28 md:w-40 md:h-40 bg-pink-500 rounded-full border-[6px] md:border-8 border-black flex flex-col items-center justify-center text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <span className="text-[10px] md:text-xs font-black uppercase">Promo</span>
          <span className="text-xl md:text-2xl font-black italic">BRO!</span>
        </motion.div>

        {/* Main Content */}
        <div className="text-center space-y-6 md:space-y-10">
          <motion.div 
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block bg-green-400 px-4 py-2 md:px-6 md:py-2 border-4 border-black rounded-full"
          >
            <span className="text-black font-black uppercase tracking-wider md:tracking-widest text-sm md:text-xl italic">
              WADUH! WEBSITE LAGI TURU... 💤
            </span>
          </motion.div>
          
          <div className="space-y-2">
            <h1 className="text-5xl md:text-8xl font-black text-black leading-none uppercase tracking-tighter">
              SERVERNYA <br/>
              <motion.span 
                animate={{ color: ["#2563eb", "#db2777", "#059669", "#2563eb"] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="text-blue-600"
              >
                KECAPEAN!
              </motion.span>
            </h1>
          </div>

          <div className="max-w-xl mx-auto space-y-6">
            <p className="text-lg md:text-2xl font-bold text-gray-800 leading-tight">
              "{randomReason}"
            </p>
            
            {/* Fake Progress Bar */}
            <div className="w-full h-10 md:h-12 bg-gray-100 border-4 border-black rounded-2xl overflow-hidden relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "12%" }}
                className="h-full bg-yellow-400 border-r-4 border-black"
              />
              <span className="absolute inset-0 flex items-center justify-center font-black uppercase text-[10px] md:text-sm px-2">
                PROGRESS PERBAIKAN: 0.0001% (Lagi nyari mood)
              </span>
            </div>
          </div>

          {/* Support Icons with Theme Styling */}
          <div className="flex justify-center gap-6 md:gap-12 py-4">
            <div className="flex flex-col items-center gap-3">
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="bg-white p-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <Hammer size={24} />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-tighter">Dipukul</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <motion.div 
                animate={{ y: [0, -5, 0] }} 
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="bg-white p-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <Coffee size={24} />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-tighter">Ngopi</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="bg-white p-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <Ghost size={24} />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-tighter">Digentayangi</span>
            </div>
          </div>

          {/* Promotion / CTA Section */}
          <div className="mt-8 md:mt-12 pt-8 md:pt-8 border-t-8 border-dotted border-gray-200">
            <p className="text-lg md:text-2xl font-black uppercase text-pink-600 mb-6 tracking-tight italic leading-none">
              Capek liat website bapuk & error mulu? <br className="hidden md:block" />
              Mau website yang sat-set-sat-set?
            </p>
            
            <motion.a 
              href="https://www.instagram.com/_brocode.id/" 
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 md:gap-4 bg-black text-white px-6 py-4 md:px-10 md:py-5 rounded-2xl md:rounded-3xl text-xl md:text-3xl font-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] hover:bg-blue-600 transition-colors group cursor-pointer"
              id="cta-button"
            >
              <Instagram size={28} className="md:w-8 md:h-8" />
              <span>@BROCODE.ID</span>
              <span className="bg-white text-black px-2 md:px-3 rounded-lg md:rounded-xl group-hover:bg-yellow-300 transition-colors">🚀</span>
            </motion.a>
            
            <p className="mt-6 text-gray-500 font-bold uppercase text-[10px] md:text-sm tracking-widest px-4">
              GAS KE INSTAGRAM @_BROCODE.ID — HARGA TEMEN, KUALITAS PATEN!
            </p>
          </div>
        </div>

        {/* Decor: Floating Elements */}
        <div className="absolute bottom-10 left-10 hidden lg:block opacity-10">
          <Wrench size={80} />
        </div>
      </main>

      <footer className="fixed bottom-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/50 z-20">
        &copy; {new Date().getFullYear()} Website Penuh Dosa | Powered by Kopi Hitam & Doa Ibu
      </footer>
    </div>
  );
}
