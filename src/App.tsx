/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  BrainCircuit, 
  Key, 
  MousePointer2, 
  Lock, 
  Eye, 
  Zap, 
  CheckCircle2, 
  X, 
  LockKeyhole,
  ArrowRight
} from 'lucide-react';

// ─────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────
const checkoutUrlBase = "https://pay.hotmart.com/R105265297E?checkoutMode=10";

// ─────────────────────────────────────────────
// UI COMPONENTS
// ─────────────────────────────────────────────

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.span 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-[#BC0000] text-white text-[10px] font-black px-3 py-1 uppercase tracking-[0.2em] inline-block ${className}`}
  >
    {children}
  </motion.span>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-16 text-center max-w-3xl mx-auto px-6">
    {subtitle && (
      <span className="text-[#BC0000] text-xs uppercase tracking-[0.4em] font-bold block mb-4">
        {subtitle}
      </span>
    )}
    <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase leading-[0.95] italic">
      {children}
    </h2>
  </div>
);

// ─────────────────────────────────────────────
// MAIN APPLICATION
// ─────────────────────────────────────────────
export default function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCtaClick = () => setShowPopup(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUrl = `${checkoutUrlBase}&name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}`;
    window.location.href = finalUrl;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#BC0000] selection:text-white overflow-x-hidden">
      
      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#BC0000]/10 blur-[120px] rounded-full opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-white/5 blur-[100px] rounded-full opacity-20" />
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-40 px-6 z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >
          <div className="flex justify-center mb-8">
            <Badge>Acceso Prohibido - Nivel de Ingeniería Social</Badge>
          </div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-[10rem] font-display font-black tracking-tighter uppercase leading-[0.8] mb-8 italic"
          >
            DEJA DE SER LA <br/> 
            <span className="text-[#BC0000] relative">
              MARIONETA
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute -bottom-2 left-0 h-4 bg-white/10 -skew-x-12 -z-10"
              />
            </span> <br/> 
            DE OTROS.
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12 font-light"
          >
            El manual táctico de 540 páginas que disecciona las 350 maniobras de manipulación usadas por el 1% para controlar el 99%. 
            <span className="text-white font-bold italic block mt-4 border-l-2 border-[#BC0000] pl-4">¿Vas a cortar los hilos o seguirás bailando?</span>
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <button 
              onClick={handleCtaClick}
              id="hero-cta"
              className="group relative bg-white text-black font-black text-2xl px-12 py-7 rounded-none hover:bg-[#BC0000] hover:text-white transition-all duration-500 transform hover:scale-105 tracking-tighter uppercase overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                SÍ, QUIERO EL CONTROL TOTAL <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0" />
            </button>
          </motion.div>
        </motion.div>

        {/* BOOK MOCKUP PREVIEW */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="mt-24 relative w-full max-w-2xl mx-auto px-4"
        >
          <div className="absolute inset-0 bg-[#BC0000]/20 blur-[80px] -z-10" />
          <img 
            src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000" 
            alt="Arsenal del Titiritero Preview" 
            className="w-full grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10 shadow-2xl skew-y-3"
          />
          <div className="absolute -bottom-10 -right-10 md:right-0 bg-[#050505] border border-[#222] p-6 hidden md:block">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-display font-black text-[#BC0000]">540</div>
              <div className="text-[10px] uppercase tracking-widest font-bold opacity-60 leading-tight">Páginas de <br/> Estrategia Pura</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* AUTHOR SIGNATURE */}
      <section className="bg-white text-black py-16 text-center relative z-10 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6"
        >
          <p className="uppercase tracking-[0.4em] text-[10px] mb-4 font-black opacity-30">Obra Firmada Por</p>
          <h3 className="text-5xl md:text-7xl font-serif italic tracking-tighter mb-4">Adrián Volkov</h3>
          <p className="text-sm max-w-sm mx-auto font-light leading-snug italic opacity-80">
            "Para entender el sistema, debes aprender a romperlo. No busco seguidores, busco arquitectos de su propio destino."
          </p>
        </motion.div>
      </section>

      {/* PAIN POINTS: REALITY SCANNER */}
      <section className="py-32 relative z-10 border-y border-white/5">
        <SectionTitle subtitle="Detección de Manipulación">¿Por qué estás aquí realmente?</SectionTitle>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {[
            { 
              t: "La Duda Constante", 
              d: "¿Sientes que tus decisiones 'libres' fueron sembradas por alguien más mediante sesgos que no ves?",
              icon: <BrainCircuit className="w-8 h-8 text-[#BC0000]" />
            },
            { 
              t: "El 'Sí' Involuntario", 
              d: "Esa incapacidad visceral de decir NO sin sentir una culpa que te ha sido programada culturalmente.",
              icon: <ShieldAlert className="w-8 h-8 text-[#BC0000]" />
            },
            { 
              t: "El Techo Invisible", 
              d: "Observas cómo individuos con menos capacidad obtienen más poder, solo por dominar el 'marco'.",
              icon: <Eye className="w-8 h-8 text-[#BC0000]" />
            }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="bg-[#111] border border-white/5 p-10 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="text-9xl font-display font-black">0{i+1}</span>
              </div>
              <div className="mb-6">{item.icon}</div>
              <h4 className="text-2xl font-display font-bold uppercase mb-6 group-hover:text-[#BC0000] transition-colors">{item.t}</h4>
              <p className="text-gray-500 font-light leading-relaxed text-lg">{item.d}</p>
              <div className="mt-8 pt-8 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#BC0000]">Diagnóstico Crítico</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI VAULT: EXCLUSIVE BONUS */}
      <section className="py-40 bg-[#080808] relative z-10 overflow-hidden">
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 text-white/5 font-display font-black text-[20vw] whitespace-nowrap pointer-events-none select-none">
          SECRET VAULT
        </div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-24 relative">
          <div className="flex-1">
            <Badge className="mb-6">Bono de Neutralización Inmediata</Badge>
            <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase italic mt-4 mb-8 leading-[0.85]">
              LA BÓVEDA DE RESPUESTAS <br/>
              <span className="text-[#BC0000]">TÁCTICAS IA</span>
            </h2>
            <p className="text-gray-400 text-xl mb-12 font-light leading-relaxed">
              ¿No tienes tiempo de leer 540 páginas hoy? Hemos diseñado 17 prompts psicológicos para que la IA pelee tus batallas por ti. 
              <span className="text-white font-bold block mt-6 border-l-4 border-[#BC0000] pl-6">Sube la captura de esa conversación difícil y deja que la IA neutralice al manipulador en segundos.</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {[
                { name: "Neutralizador de Culpa", icon: <Lock className="w-4 h-4" /> },
                { name: "Escudo de Gaslighting", icon: <ShieldAlert className="w-4 h-4" /> },
                { name: "Inversión de Marco", icon: <Zap className="w-4 h-4" /> },
                { name: "Detector de Falacias", icon: <Eye className="w-4 h-4" /> }
              ].map((li, i) => (
                <div key={i} className="flex items-center gap-4 bg-[#111] p-4 border border-white/5">
                  <div className="text-[#BC0000]">{li.icon}</div>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold">{li.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full lg:max-w-xl">
             <div className="relative group">
                <div className="absolute inset-0 bg-[#BC0000]/30 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="bg-[#111] border border-[#222] p-3 shadow-2xl relative">
                  <div className="aspect-square bg-gradient-to-br from-[#111] to-[#050505] flex items-center justify-center border border-white/5 overflow-hidden">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.05, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <BrainCircuit className="w-40 h-40 text-[#BC0000]/20" />
                    </motion.div>
                    <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                      <div className="space-y-4">
                        <LockKeyhole className="w-12 h-12 text-[#BC0000] mx-auto mb-4" />
                        <span className="block text-2xl font-display font-bold uppercase tracking-tighter">Bóveda Cifrada</span>
                        <span className="block text-[10px] uppercase tracking-[0.5em] opacity-40">Acceso Post-Compra</span>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto overflow-hidden border border-white/10 bg-[#080808]">
          <div className="grid grid-cols-2 bg-[#111] py-6 px-8 uppercase text-[10px] tracking-[0.4em] font-black border-b border-white/10">
            <div className="flex items-center gap-3 opacity-40"><X className="w-4 h-4" /> Sin este Manual</div>
            <div className="text-[#BC0000] flex items-center gap-3"><CheckCircle2 className="w-4 h-4" /> Arsenal Volkov</div>
          </div>
          {[
            ["Víctima de sesgos cognitivos", "Inmunidad ante ataques mentales"],
            ["Conversaciones fuera de control", "Control absoluto del marco (Frame)"],
            ["Reactividad emocional constante", "Sangre fría y respuesta táctica"],
            ["Esclavo de agendas ajenas", "Arquitecto de poder propio"]
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-2 py-8 px-8 text-lg border-b border-white/5 font-light">
              <div className="opacity-30 italic pr-4">{row[0]}</div>
              <div className="text-white border-l border-white/5 pl-8 font-medium italic">{row[1]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUE STACKING & PRICE */}
      <section className="py-40 bg-white text-black px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <SectionTitle subtitle="Inversión en Libertad">TU ARSENAL COMPLETO</SectionTitle>
          <div className="space-y-6 text-left mb-20">
            {[
              { n: "Manual 350 Técnicas (540 págs)", p: "$97" },
              { n: "Bóveda Táctica IA (Garantizada)", p: "$70" },
              { n: "Pan y Circo: Guía de Control Masas", p: "$47" },
              { n: "Estrategias Maquiavélicas de Venta", p: "$67" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-end border-b border-black/10 pb-4">
                <div className="space-y-1">
                  <span className="uppercase text-sm font-black tracking-widest block">{item.n}</span>
                  <span className="text-[10px] uppercase text-[#BC0000] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Incluido
                  </span>
                </div>
                <span className="font-mono line-through opacity-30 text-base">{item.p}</span>
              </div>
            ))}
          </div>
          
          <div className="mb-20">
            <p className="uppercase text-[10px] tracking-[0.5em] mb-4 opacity-40 font-black">Valor Total Percibido: $281</p>
            <div className="relative inline-block">
              <div className="text-8xl md:text-[12rem] font-display font-black tracking-tighter italic text-[#BC0000]">SOLO $27</div>
              <motion.div 
                initial={{ width: '100%' }}
                whileInView={{ width: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-white origin-right"
              />
            </div>
            <p className="text-xs mt-4 font-black uppercase tracking-[0.2em] opacity-40">*Pago único. Acceso de por vida. Sin suscripciones.</p>
          </div>

          <button 
            onClick={handleCtaClick}
            id="main-cta"
            className="group w-full bg-black text-white font-black py-8 text-3xl uppercase italic hover:bg-[#BC0000] transition-all duration-500 flex items-center justify-center gap-4"
          >
            ORDENAR EL ARSENAL <ArrowRight className="w-8 h-8 group-hover:translate-x-4 transition-transform" />
          </button>
          
          <div className="mt-12 flex flex-wrap justify-center gap-12 opacity-30 grayscale contrast-125">
            <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest"><ShieldAlert className="w-4 h-4" /> SSL Secure</div>
            <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest"><LockKeyhole className="w-4 h-4" /> Privacy First</div>
            <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest"><Zap className="w-4 h-4" /> Instant Access</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 bg-[#050505] text-center border-t border-white/5 relative z-10">
        <div className="max-w-xl mx-auto opacity-30">
          <p className="uppercase tracking-[0.5em] text-[10px] mb-6 font-black">&copy; 2024 Proyecto Titiritero / Adrián Volkov</p>
          <p className="text-[10px] leading-relaxed uppercase tracking-widest">
            Este manual es puramente educativo. El conocimiento de estas técnicas conlleva una responsabilidad ética. 
            El autor no se hace responsable del uso indebido de la información táctica aquí contenida.
          </p>
        </div>
      </footer>

      {/* STICKY CTA MOBILE */}
      <AnimatePresence>
        {scrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-[60] md:hidden"
          >
            <button 
              onClick={handleCtaClick}
              id="sticky-mobile-cta"
              className="w-full bg-[#BC0000] text-white font-black py-6 uppercase italic tracking-tighter text-xl active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              OBTENER ARSENAL — $27 <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REGISTRATION POPUP */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/98 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="bg-[#111] border border-white/10 w-full max-w-lg p-10 relative shadow-[0_0_100px_rgba(188,0,0,0.2)]"
            >
              <button 
                onClick={() => setShowPopup(false)} 
                className="absolute top-6 right-6 text-white/20 hover:text-[#BC0000] transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="text-center mb-12">
                <Badge className="mb-6">Verificación de Usuario</Badge>
                <h3 className="text-3xl md:text-5xl font-display font-black uppercase italic leading-tight">
                  ¿A dónde enviamos <br/> <span className="text-[#BC0000]">tu arsenal?</span>
                </h3>
                <p className="text-sm text-gray-500 mt-6 font-light">
                  Introduce tus datos reales para activar tu garantía y el acceso inmediato a la Bóveda de Prompts IA.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30 ml-1">Tu Nombre</label>
                  <input 
                    required
                    type="text" 
                    placeholder="E.G. ADRIÁN VOLKOV" 
                    className="w-full bg-[#050505] border border-white/10 p-5 text-sm focus:border-[#BC0000] outline-none transition-all uppercase tracking-widest font-bold placeholder:opacity-20"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30 ml-1">Tu Mejor Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="CORREO@DESTINO.COM" 
                    className="w-full bg-[#050505] border border-white/10 p-5 text-sm focus:border-[#BC0000] outline-none transition-all uppercase tracking-widest font-bold placeholder:opacity-20"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                
                <div className="pt-6">
                  <button 
                    id="submit-form"
                    className="group w-full bg-[#BC0000] text-white font-black py-6 text-lg uppercase italic hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    CONTINUAR AL CHECKOUT SEGURO <MousePointer2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </button>
                </div>

                <div className="text-center">
                  <p className="text-[8px] uppercase tracking-[0.3em] font-bold opacity-20">
                    Transacción cifrada mediante Hotmart &reg;
                  </p>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

