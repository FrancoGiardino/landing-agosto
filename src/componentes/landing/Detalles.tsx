import { motion } from 'framer-motion';
import React from 'react';

// Tarjetas provistas por el usuario
const sliderCards = [
  {
    title: 'Perfeccionamiento',
    description: 'Profundizá tus conocimientos en un área específica actualizandote día a día',
    colorKey: 'rojo-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    )
  },
  {
    title: 'Más Oportunidades',
    description: 'Accedé a posiciones de mayor jerarquía y aumentá tu potencial de ingresos.',
    colorKey: 'azul-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    )
  },
  {
    title: 'Networking',
    description: 'Conectá con profesionales y expertos del sector estratégicamente.',
    colorKey: 'rojo-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    )
  },
  {
    title: 'Cursado Flexible',
    description: 'Adaptamos el cursado a tus tiempos con modalidades híbridas y online.',
    colorKey: 'azul-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    )
  },
  {
    title: 'Cuerpo Docente',
    description: 'Aprendé de profesionales destacados con amplia trayectoria.',
    colorKey: 'rojo-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    )
  },
  {
    title: 'Validez Nacional',
    description: 'Títulos oficiales acreditados por CONEAU y con validez nacional.',
    colorKey: 'azul-ucasal',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    )
  }
];

export default function Detalles() {
  return (
    <section 
      className="py-12 flex flex-col font-sans overflow-hidden bg-white"
      style={{
        '--rojo-ucasal': '#ee1818',
        '--azul-light-ucasal': '#004180',
        '--rojo-ucasal-var1': '#f8c8c86b',
        '--azul-light-ucasal-var1': '#78b1eb6b',
        '--azul-ucasal': '#022130',
        '--ucasal-white': '#ffffff',
        '--ucasal-black': '#000000',
        '--ucasal-gray-light': '#f8f9fa',
        '--ucasal-gray-medium': '#e9ecef',
      } as React.CSSProperties}
    >
      
      <div className="contenedor mb-16">
        <div className="text-left mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-[var(--azul-ucasal)] tracking-tight">
            Conocé que es  <span className="text-[var(--rojo-ucasal)]">Segundo Ingreso</span> y su Modalidad de cursado
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-6 mx-auto mt-8">
          
          {/* Tarjeta Ancha 1: Segundo Ingreso */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="bg-[var(--ucasal-gray-light)] rounded-[16px] p-6 lg:p-8 pt-12 relative flex flex-col h-full ring-1 ring-[#00000008] shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Ícono solapado centrado arriba (Tamaño reducido) */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-[48px] h-[48px] bg-[var(--rojo-ucasal)] rounded-full flex items-center justify-center text-white shadow-md border-4 border-white">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
               </svg>
            </div>
            
            <h3 className="text-lg font-bold text-[var(--azul-ucasal)] mb-3 tracking-tight text-left">Segundo Ingreso</h3>
            
            <p className="text-[14px] text-left text-[var(--ucasal-black)] leading-[1.6] opacity-80 font-normal">
              <strong>¿Qué es?</strong> Una oportunidad para iniciar tu carrera en la segunda mitad del año y no perder el ciclo lectivo completo.
              <br/><br/>
              <strong>¿Por qué se hace?</strong> Ideal para quienes necesitan mayor flexibilidad, trabajadores o quienes no pudieron iniciar a principio de año. 
              <br/><br/>
              <strong>¿Cuándo iniciar?</strong> Las inscripciones están abiertas y las clases inician oficialmente en Agosto.
            </p>
          </motion.div>

          {/* Tarjeta Ancha 2: Modalidad a Distancia */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-[var(--ucasal-gray-light)] rounded-[16px] p-6 lg:p-8 pt-12 relative flex flex-col h-full ring-1 ring-[#00000008] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-[48px] h-[48px] bg-[var(--rojo-ucasal)] rounded-full flex items-center justify-center text-white shadow-md border-4 border-white">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
               </svg>
            </div>
            
            <h3 className="text-lg font-bold text-[var(--azul-ucasal)] mb-3 tracking-tight text-left">Modalidad a Distancia</h3>
            
            <p className="text-[14px] text-left text-[var(--ucasal-black)] leading-[1.6] opacity-80 mb-4 font-normal">
               Un modelo educativo de excelencia mediado al 100% por tecnología y de manera online de punta a punta.
            </p>

            <ul className="text-[14px] text-left text-[var(--ucasal-black)] opacity-80 space-y-3 mt-auto">
              <li className="flex items-start gap-2">
                 <span className="text-[var(--rojo-ucasal)] mt-0.5">•</span>
                 <span className="leading-[1.5]"><strong>Aulas virtuales:</strong> Cursado asincrónico integral gestionado mediante el Campus Virtual.</span>
              </li>
              <li className="flex items-start gap-2">
                 <span className="text-[var(--rojo-ucasal)] mt-0.5">•</span>
                 <span className="leading-[1.5]"><strong>Herramientas:</strong> Participación activa en foros, trabajos prácticos y bibliografía digital sin viajar.</span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>

      {/* SECCIÓN 2: MARQUEE CONTINUO CON HTML PROVISTO */}
      <div className="w-full bg-white relative mt-4 mb-8">
        <div className="contenedor text-left mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-[var(--azul-ucasal)] tracking-tight">
            ¿Por qué estudiar <span className="text-[var(--rojo-ucasal)]">un posgrado?</span>
          </h2>
        </div>

        <style>{`
          @keyframes scrollInfinitoBase {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-100% - 1.5rem)); } /* gap-6 es 1.5rem */
          }
          .animate-infinite-scroll {
            animation: scrollInfinitoBase 45s linear infinite;
          }
          .marquee-container-base:hover .animate-infinite-scroll {
            animation-play-state: paused;
          }
        `}</style>

        {/* Contenedor Carrusel Infinito con class mask-gradient */}
        <div 
          className="mt-8 w-full inline-flex flex-nowrap overflow-hidden marquee-container-base relative mask-gradient pb-10"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent)'
          }}
        >

          {/* Bloque 1 */}
          <div className="flex shrink-0 items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll gap-6 px-3">
            {sliderCards.map((card, idx) => (
              <div
                key={`block1-${idx}`}
                className={`w-80 shrink-0 group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 relative mt-8 hover:border-[var(--${card.colorKey})]/30`}
              >
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-14 bg-[var(--${card.colorKey})]/10 rounded-full flex items-center justify-center group-hover:bg-[var(--${card.colorKey})] transition-colors duration-300`}>
                  <svg 
                    className={`w-7 h-7 text-[var(--${card.colorKey})] group-hover:text-white transition-colors duration-300`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    {card.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mt-8">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            ))}
          </div>

          {/* Bloque 2 (Duplicado para efecto visual Seamless) */}
          <div className="flex shrink-0 items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll gap-6 px-3" aria-hidden="true">
            {sliderCards.map((card, idx) => (
              <div
                key={`block2-${idx}`}
                className={`w-80 shrink-0 group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 relative mt-8 hover:border-[var(--${card.colorKey})]/30`}
              >
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-14 bg-[var(--${card.colorKey})]/10 rounded-full flex items-center justify-center group-hover:bg-[var(--${card.colorKey})] transition-colors duration-300`}>
                  <svg 
                    className={`w-7 h-7 text-[var(--${card.colorKey})] group-hover:text-white transition-colors duration-300`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    {card.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mt-8">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
