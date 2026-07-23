'use client';

import React from 'react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';

const PROJECTS = [
  {
    name: 'Aura Sovereign Enclave',
    location: 'Devanahalli Airport Corridor',
    status: 'Ready for Registration',
    area: '1,200 – 4,000 sq.ft Plots',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'The Celestial Estate',
    location: 'Sarjapur - Whitefield IT Corridor',
    status: 'Pre-Launch Privilege',
    area: '1,500 – 5,000 sq.ft Plots',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Aura Crest Meadows',
    location: 'Bannerghatta Hillside Reserve',
    status: 'Immediate Handover',
    area: '2,400 – 6,000 sq.ft Plots',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
  },
];

const SIDE_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80', alt: 'Landscaped garden' },
  { src: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80', alt: 'Underground Infrastructure' },
  { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', alt: 'Aerial view' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80', alt: 'Clubhouse amenities' },
];

/* ── Smooth Scroll Provider ─────────────────────────────────── */

function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <div className="scroll-smooth">{children}</div>;
}

/* ── Center hero image with clip-path reveal ───────────────── */

function HeroCenter() {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const clipInset = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const clipInsetInv = useTransform(clipInset, (v) => 100 - v);
  const clipPath = useMotionTemplate`polygon(0% ${clipInset}%, 100% ${clipInset}%, 100% ${clipInsetInv}%, 0% ${clipInsetInv}%)`;
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="relative h-[100dvh] overflow-hidden bg-black">
      <motion.div
        style={{ y, clipPath }}
        className="absolute inset-0"
      >
        <div className="absolute inset-[-20%]">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90"
            alt="Aura Luxury Plotted Development"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-85"
          />
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/90 via-transparent to-[#0a0a0a]/70" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/60" />

      <motion.div
        style={{ opacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-xs font-mono uppercase tracking-[0.35em] text-amber-400 font-semibold"
        >
          Aura Landmarks • Luxury Villa Plots
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Where Land
          <br />
          <span className="text-amber-400 italic">Meets Legacy</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-base text-zinc-300 sm:text-lg font-light leading-relaxed"
        >
          Curated RERA-approved plotted communities in Bangalore&apos;s most coveted growth corridors — designed for generational wealth.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-10 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400"
        >
          <span>Scroll to explore developments</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="ml-1 animate-bounce text-amber-400"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── Side parallax images ─────────────────────────────────── */

function SideImage({
  src,
  alt,
  offset,
}: {
  src: string;
  alt: string;
  offset: number;
}) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative h-[280px] w-[200px] overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl sm:h-[350px] sm:w-[240px]"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
    </motion.div>
  );
}

function SideParallax() {
  return (
    <div className="relative -mt-[20vh] hidden lg:block z-20 pointer-events-none">
      <div className="mx-auto flex max-w-7xl justify-between px-8">
        <div className="flex flex-col gap-12 pt-20">
          {SIDE_IMAGES.slice(0, 2).map((img, i) => (
            <SideImage key={i} src={img.src} alt={img.alt} offset={i * 80} />
          ))}
        </div>
        <div className="flex flex-col gap-12 pt-52">
          {SIDE_IMAGES.slice(2, 4).map((img, i) => (
            <SideImage key={i} src={img.src} alt={img.alt} offset={(i + 2) * 80} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Project schedule / portfolio ─────────────────────────── */

function ProjectSchedule() {
  return (
    <section className="relative z-10 bg-zinc-950 py-20 sm:py-28 lg:py-32 border-t border-zinc-900">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 text-center space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.35em] text-amber-400">
            Portfolio Collection
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Signature Plotted Enclaves
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 font-light">
            Every plot parcel is engineered with 100% underground utilities, 60ft asphalted avenues, and BDA/RERA clear titles.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                delay: i * 0.15,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md transition-all duration-500 hover:border-amber-500/50 hover:bg-zinc-900"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <span className="absolute top-4 right-4 rounded-full px-3 py-1 text-[11px] font-mono uppercase font-semibold text-amber-400 border border-amber-500/30 bg-zinc-950/80 backdrop-blur-md">
                  {project.status}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-zinc-400">{project.location}</p>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs font-mono">
                  <span className="text-zinc-300">📐 {project.area}</span>
                  <a href="/projects" className="flex items-center gap-1 font-semibold text-amber-400 hover:text-white transition-colors">
                    Explore
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Main export ──────────────────────────────────────────── */

export default function SmoothScrollHero() {
  return (
    <SmoothScrollProvider>
      <HeroCenter />
      <SideParallax />
      <ProjectSchedule />
    </SmoothScrollProvider>
  );
}
