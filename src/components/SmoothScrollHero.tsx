'use client';

import React, { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const PROJECTS = [
  {
    name: 'Suprath Sovereign Enclave',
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
    name: 'Suprath Crest Meadows',
    location: 'Bannerghatta Hillside Reserve',
    status: 'Immediate Handover',
    area: '2,400 – 6,000 sq.ft Plots',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
  },
];

const SECTION_HEIGHT = 1500;

export function SmoothScrollHero() {
  return (
    <div className="bg-white text-black">
      <Hero />
      <Schedule />
    </div>
  );
}

const Hero = () => {
  return (
    <div
      style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}
      className="relative w-full bg-zinc-950"
    >
      <CenterImage />
      <ParallaxImages />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </div>
  );
};

const CenterImage = () => {
  const { scrollY } = useScroll();

  const backgroundSize = useTransform(
    scrollY,
    [0, SECTION_HEIGHT + 500],
    ['120%', '100%']
  );
  const opacity = useTransform(
    scrollY,
    [SECTION_HEIGHT, SECTION_HEIGHT + 500],
    [1, 0]
  );

  return (
    <motion.div
      className="sticky top-0 h-screen w-full overflow-hidden"
      style={{ opacity }}
    >
      <motion.div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop)',
          backgroundSize,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />

        {/* TOP RIGHT UPPER POSTURE: Headline */}
        <div className="absolute top-16 sm:top-24 right-6 sm:right-16 text-right max-w-xl z-20 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white text-black text-xs font-mono uppercase tracking-[0.25em] font-bold shadow-xl">
            RERA Approved • Airport Corridor
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold leading-none tracking-tight text-white drop-shadow-lg">
            Where Land <br />
            <span className="italic font-light text-zinc-300">Meets Legacy</span>
          </h1>

          <p className="text-xs sm:text-sm text-zinc-200 font-light leading-relaxed max-w-md ml-auto drop-shadow-md">
            Curated BDA & RERA approved villa plot canvases in Bangalore&apos;s fastest growing corridors — engineered for generational wealth.
          </p>

          <div className="pt-2 flex items-center justify-end space-x-3">
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-all flex items-center space-x-2 shadow-xl"
            >
              <span>Book Site Visit</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </Link>
          </div>
        </div>

        {/* BOTTOM LEFT POSTURE: Brand Identity */}
        <div className="absolute bottom-16 sm:bottom-20 left-6 sm:left-16 text-left max-w-md z-20 space-y-3">
          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-white block drop-shadow-lg">
              SUPRATH GOWDA
            </span>
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-zinc-300 block font-medium">
              Ultra-Luxury Plotted Enclaves
            </span>
          </div>

          <div className="pt-2 flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-zinc-300">
            <span>Scroll to explore layouts</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-white" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ParallaxImages = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-[600px] relative z-20 space-y-12">
      <ParallaxImg
        src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
        alt="Landscaped garden"
        start={-100}
        end={100}
        className="w-1/3 rounded-3xl border border-zinc-200 shadow-2xl bg-white"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?q=80&w=1200&auto=format&fit=crop"
        alt="Underground Infrastructure"
        start={150}
        end={-150}
        className="mx-auto w-2/3 rounded-3xl border border-zinc-200 shadow-2xl bg-white"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop"
        alt="Aerial view"
        start={-100}
        end={100}
        className="ml-auto w-1/3 rounded-3xl border border-zinc-200 shadow-2xl bg-white"
      />
    </div>
  );
};

const ParallaxImg = ({
  className,
  alt,
  src,
  start,
  end,
}: {
  className?: string;
  alt: string;
  src: string;
  start: number;
  end: number;
}) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`;

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      ref={ref}
      style={{ transform, opacity }}
    />
  );
};

const Schedule = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 text-black bg-white border-t border-zinc-200/80">
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block font-semibold">Portfolio Collection</span>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-black sm:text-5xl">
          Signature Plotted Enclaves
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 font-light">
          Every plot parcel is engineered with 100% underground utilities, 60ft asphalted avenues, and BDA/RERA clear titles.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-xl shadow-zinc-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-zinc-900/10 hover:border-zinc-300"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.img}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute top-4 right-4 rounded-full px-3.5 py-1 text-[11px] font-mono uppercase font-semibold text-black bg-white/90 backdrop-blur-md shadow-sm">
                {project.status}
              </span>
            </div>

            <div className="p-7 space-y-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-black group-hover:text-zinc-700 transition-colors">
                  {project.name}
                </h3>
                <p className="mt-1 text-xs font-mono text-zinc-500">{project.location}</p>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-mono">
                <span className="text-zinc-700 font-medium">{project.area}</span>
                <Link href="/projects" className="flex items-center gap-1.5 font-bold text-black hover:text-zinc-600 transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SmoothScrollHero;
