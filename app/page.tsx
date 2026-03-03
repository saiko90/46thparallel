"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Pickaxe, Wind, Flame, MapPin, Anchor, MountainSnow, Sparkles } from "lucide-react";

// --- PARTICULES : TEMPÊTE DE POUSSIÈRE DE QUARTZ & GLACE ---
const Particles = () => {
  const [particles, setParticles] = useState<Array<{ id: number; left: string; delay: string; duration: string; size: number }>>([]);

  useEffect(() => {
    // Augmentation de la densité pour une immersion AAA
    const arr = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`, // Délais plus étalés
      duration: `${15 + Math.random() * 25}s`, // Mouvements plus lents et majestueux
      size: Math.random() * 4 + 1, // Variété de tailles
    }));
    setParticles(arr);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-[-20px] bg-cyan-100 rounded-full"
          style={{ left: p.left, width: p.size, height: p.size, opacity: Math.random() * 0.3 + 0.1 }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.random() * 150 - 75], // Légère dérive horizontale
            rotate: [0, Math.random() * 360],
          }}
          transition={{
            duration: parseFloat(p.duration),
            delay: parseFloat(p.delay),
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

// --- HOVER EFFECT 3D POUR LES CARTES ---
const Hover3DCard = ({ children }: { children: React.ReactNode }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    // Sensibilité de la rotation
    setRotateX(-mouseY / 15); 
    setRotateY(mouseX / 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ perspective: 1000 }} // Nécessaire pour l'effet 3D
      className="p-8 border border-zinc-800 hover:bg-zinc-900/50 hover:border-cyan-800/50 transition-colors group cursor-pointer relative"
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yHeroText = useTransform(scrollYProgress, [0, 0.25], ["0%", "200%"]);
  const opacityHeroText = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <main className="bg-zinc-950 text-slate-300 min-h-screen font-sans overflow-x-hidden selection:bg-cyan-900 selection:text-white">
      <Particles />

      {/* --- BROUILLARD MAGIQUE / AURORA (AAA IMMERSION) --- */}
      <div className="fixed inset-0 z-0 opacity-10 blur-[150px] pointer-events-none">
        <motion.div
          animate={{ x: ["-50%", "50%"], y: ["-30%", "30%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-cyan-950 rounded-full"
        />
        <motion.div
          animate={{ x: ["50%", "-50%"], y: ["30%", "-30%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut", delay: 10 }}
          className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-900 rounded-full"
        />
      </div>

      {/* --- HERO : L'APPEL DE L'ALTITUDE MINÉRALE --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden z-10">
        <motion.div style={{ scale: scaleImage }} className="absolute inset-0 z-0">
          {/* Placeholder: Ta vidéo drone/torrent glaciaire */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070')] bg-cover bg-center opacity-25 mix-blend-luminosity scale-105 animate-[pulse_12s_ease-in-out_infinite]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/70 to-zinc-950" />
        </motion.div>
        
        <motion.div style={{ y: yHeroText, opacity: opacityHeroText }} className="relative z-10 text-center px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
            className="flex items-center justify-center gap-3 text-cyan-500 uppercase text-xs font-bold tracking-[0.4em] mb-6"
          >
            <Sparkles size={16} /> Swiss Alpine Sculptures <Sparkles size={16} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, tracking: "-0.05em" }} animate={{ opacity: 1, tracking: "tighter" }} transition={{ duration: 2, ease: "easeOut" }}
            className="text-6xl md:text-[9rem] font-black uppercase tracking-tighter leading-none text-white selection:bg-cyan-500"
          >
            The 46th<br />Parallel
          </motion.h1>
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: "7rem", opacity: 1 }} transition={{ delay: 2, duration: 1.5 }}
            className="mx-auto mt-12 w-[2px] bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_20px_2px_rgba(6,182,212,0.7)]"
          />
        </motion.div>
      </section>

      {/* --- LE MANIFESTE : VOYAGE MINÉRAL --- */}
      <section className="py-32 px-6 md:px-24 max-w-5xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "-100px" }} transition={{ duration: 1.2 }}
          className="text-4xl md:text-6xl font-light leading-tight text-white"
        >
          Ce n'est pas un luminaire.<br />
          <span className="text-zinc-600">C'est le filon que vous posséderez.</span>
        </motion.h2>
      </section>

      {/* --- L'EXPÉDITION & L'ALTITUDE --- */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 1 }}>
            <h3 className="text-sm text-cyan-600 font-mono mb-4 flex items-center gap-2"><Sparkles size={14}/> [ 01. L'EXPÉDITION ]</h3>
            <h4 className="text-4xl text-white font-bold mb-6">À 2000m, nous n'extrayons pas, nous pactisons.</h4>
            <p className="text-lg text-zinc-400 leading-relaxed mb-6">
              Bois d'érosion lessivés par les torrents glacés, quartz massifs brisés à la main. Notre univers gravite autour de ces deux éléments immuables. Chaque ascension est une lutte, chaque pièce unique est le trophée de cette alliance avec la haute montagne.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-zinc-200"><MapPin size={16} /> Valais, Suisse</div>
              <div className="flex items-center gap-2 text-sm text-zinc-200"><MountainSnow size={16} /> 2000m+</div>
            </div>
          </motion.div>
          <div className="relative h-[550px] bg-zinc-800 rounded-sm overflow-hidden group border border-zinc-700 hover:border-cyan-700/50 transition-colors">
             {/* PLACEHOLDER VIDEO DRONE/TORRENT GLACIAIRE */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2076')] bg-cover bg-center opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="border border-white/40 px-8 py-3 backdrop-blur-sm text-xs tracking-widest text-white uppercase group-hover:bg-white group-hover:text-black transition-colors">VOYAGER DANS LA VALLÉE</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- LES ÉLÉMENTS : BOIS ALPIN & QUARTZ --- */}
      <section className="py-32 relative z-10 max-w-7xl mx-auto px-6">
        <h3 className="text-sm text-cyan-600 font-mono mb-16 text-center">[ 02. LA MATIÈRE NOBLE ]</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <Hover3DCard>
            <Pickaxe className="text-cyan-500 mb-6 group-hover:shadow-[0_0_15px_1px_rgba(6,182,212,0.8)] transition-shadow" size={32} />
            <h4 className="text-2xl text-white font-bold mb-4">Quartz Cristallin de Bitsch</h4>
            <p className="text-zinc-400">
              Chaque éclat est purifié, lavé et scellé dans une résine époxy cristalline. C'est le cœur Diffraction, transformant la lumière adressable en une faille minérale scintillante. Bijoux, décors, sculptures : le quartz est notre signature.
            </p>
          </Hover3DCard>

          <Hover3DCard>
            <Wind className="text-cyan-500 mb-6 group-hover:shadow-[0_0_15px_1px_rgba(6,182,212,0.8)] transition-shadow" size={32} />
            <h4 className="text-2xl text-white font-bold mb-4">Bois Flotté d'Altitude</h4>
            <p className="text-zinc-400">
              Torturés par l'érosion à 2000m+, ces bois portent les cicatrices des éléments. Nous les traitons comme des fossiles sacrés, les mariant à l'ingénierie helvétique pour une longévité absolue.
            </p>
          </Hover3DCard>

        </div>
      </section>

      {/* --- LE SAVOIR-FAIRE SUISSE --- */}
      <section className="py-24 bg-black border-y border-zinc-900 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-sm text-cyan-600 font-mono mb-8">[ 03. SWISS PRECISION MANUFACTURE ]</h3>
          <h4 className="text-3xl md:text-5xl text-white font-light mb-8">L'ingénierie suisse au service de l'anomalie géologique.</h4>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Notre atelier de Conthey est le laboratoire de cette fusion. Fraisage micrométrique, dissipation thermique en aluminium, câblage textile haut de gamme et électronique certifiée. L'objet final est une œuvre d'art, garantie contre le temps et les xylophages.
          </p>
        </div>
      </section>

      {/* --- LA COLLECTION ORIGINE (3 PIÈCES) --- */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h3 className="text-sm text-cyan-600 font-mono mb-4">[ 04. LE DROP INAUGURAL ]</h3>
              <h4 className="text-4xl text-white font-bold">Origine Collection</h4>
            </div>
            <p className="text-cyan-500 font-mono text-sm hidden md:block">/// SEULEMENT 3 TRÉSORS DISPONIBLES</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARTE PRODUIT 1 (3D EFFECT) */}
            <Hover3DCard>
              <div className="h-[400px] bg-zinc-900 mb-6 relative overflow-hidden flex items-center justify-center border border-zinc-800 group-hover:border-cyan-700/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10" />
                <p className="z-20 text-xs tracking-widest text-zinc-600 uppercase">[ MACRO: QUARTZ GLOWING IN DRIFTWOOD ]</p>
                {/* Glowing effect inside card on hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/10 blur-[60px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-1000" />
              </div>
              <p className="text-xs text-zinc-500 font-mono mb-2">GPS: 46° 13' 22" N / 7° 19' 45" E</p>
              <h5 className="text-xl text-white font-bold mb-2 flex justify-between items-center gap-2">
                <span>The Glacier Vein Sculpture</span>
                <span className="text-cyan-500 text-lg">1,200 CHF</span>
              </h5>
              <div className="w-full h-[1px] bg-zinc-800 group-hover:bg-cyan-500 group-hover:shadow-[0_0_10px_1px_rgba(6,182,212,0.8)] transition-all mt-4" />
            </Hover3DCard>
            
            {/* Pièce 2 et 3 en attente... */}
            <div className="p-8 border border-zinc-800 hover:border-zinc-700 transition-colors opacity-40grayscale">
              <div className="h-[400px] bg-black border border-zinc-900 mb-6 flex items-center justify-center"><p className="text-xs tracking-widest text-zinc-700 uppercase">TRÉSOR N°002 - IN PROGRESS</p></div>
              <div className="w-full h-[1px] bg-zinc-800 mt-4" />
            </div>
            <div className="p-8 border border-zinc-800 hover:border-zinc-700 transition-colors opacity-40 grayscale">
              <div className="h-[400px] bg-black border border-zinc-900 mb-6 flex items-center justify-center"><p className="text-xs tracking-widest text-zinc-700 uppercase">TRÉSOR N°003 - IN PROGRESS</p></div>
              <div className="w-full h-[1px] bg-zinc-800 mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 border-t border-zinc-900 text-center text-zinc-600 text-sm bg-black relative z-10">
        <p>THE 46TH PARALLEL © 2026. Handcrafted in the Swiss Alps, Valais.</p>
      </footer>
    </main>
  );
}