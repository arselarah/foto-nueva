import React from "react";
import Page from "@/components/page";
import { motion } from "framer-motion";
import { Cinzel, Outfit, Playfair_Display } from "next/font/google";
import MasonryHome from "@/components/MasonryHome";
import PortafolioAll from "@/components/PortafolioAll";
import Link from "next/link";

const outfit = Outfit({
  subsets: ["latin"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
});

export default function portafolio() {
  return (
    <>
      <Page>
        <motion.section
          className="hero relative w-full min-h-[500px] h-[50svh] overflow-hidden flex justify-center items-center bg-[#f6f6f2] z-[1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-transparent opacity-25 z-[9]" />
          {/* Contenido Fijo (Título) */}
          <motion.div
            className="absolute bottom-[5rem] z-[9] text-black w-fit"
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            <h1
              className={`text-clamp-titles-innerpage mt-4 text-nowrap text-center ${cinzel.className} font-light`}
            >
              PORTAFOLIO DE BODAS
            </h1>
            <p
              className={`
            text-clamp-text-home-lg
            text-gray-600
            leading-relaxed
            mb-10
            xl:max-w-[820px]
            text-center
            mx-auto
            ${outfit.className}
            font-extralight
            `}
            >
              Preparación, ceremonia, retratos y fiesta. Una galería completa
              sostiene todo el día, no solo las fotos más bonitas.
            </p>
          </motion.div>
        </motion.section>
        <section>
          <PortafolioAll />
        </section>
        <section>
          <article
            className="
          px-6 xl:px-20 pb-[5rem] xl:pb-[10rem]
        "
          >
            <div>
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 50 }} // Estado inicial
                  whileInView={{ opacity: 1, y: 0 }} // Cuando entra al viewport
                  viewport={{ once: true, amount: 1 }} // Configuración del viewport
                  transition={{ duration: 0.8, ease: "easeOut" }} // Duración y tipo de transición
                  className={`
              text-clamp-titles-lg
              text-black
              text-center
              px-6 md:px-20
              pt-[5rem] md:pt-[10rem]
              pb-[2rem] md:pb-[5rem]
              mx-auto
              max-w-[1280px]
              ${cinzel.className}
            `}
                >
                  HISTORIAS REALES, ELEGANCIA NATURAL
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 50 }} // Estado inicial
                  whileInView={{ opacity: 1, y: 0 }} // Cuando entra al viewport
                  viewport={{ once: true, amount: 1 }} // Configuración del viewport
                  transition={{ duration: 0.8, ease: "easeOut" }} // Duración y tipo de transición
                  className={`
            text-clamp-text-home-lg
            text-gray-600
            leading-relaxed
            mb-10
            xl:max-w-[820px]
            text-center
            mx-auto
            ${outfit.className}
            font-extralight
            `}
                >
                  Si se imaginan su boda contada así, consulten su fecha.
                  Fotografo bodas en Torreón y destino y ya están abiertas las
                  fechas 2027.
                </motion.p>
                <Link
                  href="/contacto"
                  className={`${outfit.className} tracking-wider font-light text-center px-8 py-2 text-xl uppercase border-2 border-black hover:bg-black hover:text-white transition-colors duration-300 backdrop-blur-3x1 bg-white/20 mx-auto block w-fit`}
                >
                  Consulta tu fecha
                </Link>
              </div>
            </div>
          </article>
        </section>
      </Page>
    </>
  );
}
