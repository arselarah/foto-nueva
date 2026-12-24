import Page from "@/components/page";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cinzel, Outfit, Playfair_Display } from "next/font/google";
import { useRef } from "react";
import { projects } from "@/data";
import Card from "@/components/Card";
import Link from "next/link";
//import Image from "next/image";

const outfit = Outfit({
  subsets: ["latin"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
});

export default function Perfil() {
  const container = useRef(null);
  const containerBridge = useRef(null);
  const containerHero = useRef(null);
  const { scrollYProgress: scrollYProgress1 } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: scrollYProgress2 } = useScroll({
    target: containerBridge,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress2, [0, 1], ["0%", "100%"]);

  const { scrollYProgress: scrollYProgressHero } = useScroll({
    target: containerHero,
    offset: ["start end", "start start"],
  });

  const backgroundYHero = useTransform(
    scrollYProgressHero,
    [0, 1],
    ["0%", "100%"],
  );
  // const scale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  return (
    <Page>
      <motion.section
        className='hero relative w-full min-h-[500px] h-svh overflow-hidden bg-[url("/assets/me.jpg")] bg-cover bg-no-repeat bg-center flex justify-center xl:justify-normal'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ backgroundPositionY: backgroundYHero }}
      >
        <div className="absolute inset-0 bg-black opacity-25 z-[9]" />
        {/* Contenido Fijo (Título) */}
        <motion.div
          className="absolute bottom-[5rem] z-[9] text-white w-fit xl:left-20"
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          {/* <h1
            className={`text-clamp-titles-innerpage mt-4 text-nowrap text-center ${playfairDisplay.className} font-light`}
          >
            Hola, soy Arsenio Lara
          </h1> */}
          <div className="relative w-full flex flex-row justify-around mx-auto">
            {/* {["F", "O", "T", "O", "G", "R", "A", "F", "Í", "A"].map(
              (text, idx) => (
                <p
                  key={idx}
                  className={`${playfairDisplay.className} text-clamp-Subtitles-innerpage font-thin tracking-[] text-center`}
                >
                  {text}
                </p>
              ),
            )} */}
            {/* <p>Fotografo bodas en Torreón y destino</p> */}
          </div>
        </motion.div>
      </motion.section>
      <section ref={containerHero} className="bg-[#f2f2ee]">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`
              text-clamp-titles
              text-black
              text-center
              px-6 md:px-20
              pt-[5rem] md:pt-[10rem]
              pb-[10rem] md:pb-[15rem]
              mx-auto
              max-w-[1280px]
              ${cinzel.className}
            `}
          >
            Hola, soy Arsenio Lara.
            <br />
            Fotógrafo de bodas en Torreón y destino
          </motion.h2>
        </div>
      </section>
      <article
        className="relative px-6 md:px-20
              pt-[5rem] md:pt-[10rem]
              pb-[10rem] md:pb-[15rem] max-w-[1920px] mx-auto"
      >
        <div
          className={`${outfit.className} font-extralight relative mx-auto 2xl:mx-0 2xl:sticky 2xl:top-1/2 2xl:-translate-y-1/2 max-w-[40rem] 2xl:pr-16 2xl:mt-[30vw] 2xl:mb-[11vw] z-10`}
          // style={{ opacity: scrollYProgress }}
        >
          <p
            className="
              text-clamp-text-home
              text-gray-600
              leading-relaxed
              mb-4
            "
          >
            Desde 2015 documento bodas con un enfoque de historias reales y
            elegancia natural: sin poses forzadas, sin detener la celebración y
            con atención a los momentos que pasan una sola vez.
          </p>
          <p
            className="
              text-clamp-text-home
              text-gray-600
              leading-relaxed
              mb-4
              xl:max-w-[640px]
            "
          >
            Quiero que al ver tu galería te reconozcas y recuerdes cómo se
            sintió estar ahí.
          </p>

          <p
            className="
              text-clamp-text-home
              text-gray-600
              leading-relaxed
              xl:max-w-[640px]
              mb-20
            "
          >
            Fotografo bodas en Torreón y destino. Fechas 2027 abiertas.
          </p>
          <Link
            href="/contacto"
            className={`${outfit.className} tracking-wider font-light text-center px-8 py-2 text-xl uppercase border-2 border-black hover:bg-black hover:text-white transition-colors duration-300 backdrop-blur-3x1 bg-white/20`}
          >
            Consulta tu fecha
          </Link>
        </div>
        <main className="relative">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            return (
              <Card
                key={i}
                i={i}
                {...project}
                progress={scrollYProgress1}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </main>
      </article>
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
                Consulta tu fecha 2027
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
            xl:max-w-[640px]
            text-center
            mx-auto
            ${outfit.className}
            font-extralight
            `}
              >
                Cuéntame tu fecha, ciudad o venue y un poco de su historia.
                Reviso disponibilidad para bodas en Torreón y destino.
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
      {/* <motion.article
        ref={containerBridge}
        className="puente perfil
          relative
          w-full
          aspect-square md:aspect-video
          
          bg-no-repeat
          bg-cover
          bg-negro
          overflow-hidden
          
        "
        style={{ backgroundPositionY: backgroundY }}
      >
        <div
          className="
          absolute
          inset-0
          top-0
          left-0
          bg-negro/55
          "
        ></div>
      </motion.article> */}
    </Page>
  );
}
